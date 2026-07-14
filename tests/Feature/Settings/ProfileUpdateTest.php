<?php

namespace Tests\Feature\Settings;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ProfileUpdateTest extends TestCase
{
    use RefreshDatabase;

    public function test_profile_page_is_displayed()
    {
        $user = User::factory()->create();

        $response = $this
            ->actingAs($user)
            ->get('/settings/profile');

        $response->assertOk();
    }

    public function test_profile_information_can_be_updated()
    {
        $user = User::factory()->create();

        $response = $this
            ->actingAs($user)
            ->post('/settings/profile', [
                'fullname' => 'Test User',
                'location' => 'Manila',
                'mobile_number' => '09171234567',
                'alternative_email' => 'test@example.com',
            ]);

        $response
            ->assertSessionHasNoErrors()
            ->assertRedirect('/settings/profile');

        $user->refresh();

        $this->assertSame('Test User', $user->profile->fullname);
        $this->assertSame('Manila', $user->profile->location);
        $this->assertSame('09171234567', $user->profile->mobile_number);
        $this->assertSame('test@example.com', $user->profile->alternative_email);
    }

    public function test_existing_profile_information_can_be_updated()
    {
        $user = User::factory()->create();

        $user->profile()->create([
            'fullname' => 'Original Name',
        ]);

        $response = $this
            ->actingAs($user)
            ->post('/settings/profile', [
                'fullname' => 'Updated Name',
                'location' => 'Quezon City',
            ]);

        $response
            ->assertSessionHasNoErrors()
            ->assertRedirect('/settings/profile');

        $profile = $user->refresh()->profile;

        $this->assertSame('Updated Name', $profile->fullname);
        $this->assertSame('Quezon City', $profile->location);
    }

    public function test_user_can_delete_their_account()
    {
        $user = User::factory()->create();

        $response = $this
            ->actingAs($user)
            ->delete('/settings/profile', [
                'password' => 'password',
            ]);

        $response
            ->assertSessionHasNoErrors()
            ->assertRedirect('/');

        $this->assertGuest();
        $this->assertNull($user->fresh());
    }

    public function test_correct_password_must_be_provided_to_delete_account()
    {
        $user = User::factory()->create();

        $response = $this
            ->actingAs($user)
            ->from('/settings/profile')
            ->delete('/settings/profile', [
                'password' => 'wrong-password',
            ]);

        $response
            ->assertSessionHasErrors('password')
            ->assertRedirect('/settings/profile');

        $this->assertNotNull($user->fresh());
    }
}
