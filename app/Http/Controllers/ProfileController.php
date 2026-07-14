<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class ProfileController extends Controller
{
    /**
     * Show owned profile  page.
     */
    public function index(Request $request): Response
    {
        return Inertia::render('profile/index', [
            'user' => $request->user()->load([
                'profile',
            ]),
        ]);
    }
    /**
     * Show the other user's profile.
     */
    public function show(User $user): Response
    {
        $user->load([
            'profile',
        ]);

        return Inertia::render('profile/show', [
            'user' => $user,
        ]);
    }

    /**
     * Show the user's profile settings page.
     */
    public function edit(Request $request): Response
    {
        $user = $request->user()->load('profile');

        return Inertia::render('settings/profile', [
            'mustVerifyEmail' => $user instanceof MustVerifyEmail,
            'status' => session('status'),
            'profile' => $user->profile,
        ]);
    }

    /**
     * Update the user's profile settings.
     */
    public function update(Request $request): RedirectResponse
    {
        $user = $request->user();
        $profile = $user->profile;

        $disk = Storage::disk('public');
        $avatarPath = $profile?->avatar_url;

        // Remove avatar
        if ($request->boolean('remove_avatar')) {
            if ($avatarPath && $disk->exists($avatarPath)) {
                $disk->delete($avatarPath);
            }

            $avatarPath = null;
        }

        // Upload new avatar
        elseif ($request->hasFile('avatar')) {
            $newAvatar = $request->file('avatar')->store('avatars', 'public');

            if ($avatarPath && $disk->exists($avatarPath)) {
                $disk->delete($avatarPath);
            }

            $avatarPath = $newAvatar;
        }

        $user->profile()->updateOrCreate(
            [
                'user_id' => $user->id,
            ],
            [
                'fullname' => $request->fullname,
                'location' => $request->location,
                'mobile_number' => $request->mobile_number,
                'alternative_email' => $request->alternative_email,
                'avatar_url' => $avatarPath,
            ]
        );

        return to_route('profile.edit')->with('message', 'Profile updated successfully.');
    }
    /**
     * Delete the user's account.
     */
    public function destroy(Request $request): RedirectResponse
    {
        $request->validate([
            'password' => ['required', 'current_password'],
        ]);

        $user = $request->user();

        Auth::logout();

        $user->delete();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/');
    }
}
