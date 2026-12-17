<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\User;

class AdminUserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'admin@atsense.in'],
            [
                'name'     => 'ATSense Admin',
                'password' => Hash::make('anee3434@1991'),
                'is_admin' => true,
            ]
        );
    }
}
