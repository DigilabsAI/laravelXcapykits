<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Spatie\Activitylog\Models\Activity;
use Tests\TestCase;

class ActivityLogTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_changes_are_recorded_without_password_data(): void
    {
        $user = User::factory()->create(['username' => 'before']);

        $user->update(['username' => 'after']);

        $activity = Activity::query()
            ->where('subject_type', User::class)
            ->latest('id')
            ->firstOrFail();

        $this->assertSame('updated', $activity->description);
        $this->assertSame('after', $activity->getExtraProperty('attributes')['username']);
        $this->assertArrayNotHasKey('password', $activity->properties->toArray());
    }
}
