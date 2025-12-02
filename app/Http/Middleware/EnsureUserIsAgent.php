<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

/**
 * EnsureUserIsAgent
 *
 * Restricts access to routes that require an "agent" role.
 */
class EnsureUserIsAgent
{
    public function handle(Request $request, Closure $next): Response
    {
        $user = Auth::user();

        if (! $user || ! method_exists($user, 'isAgent') || ! $user->isAgent()) {
            abort(403, 'This area is restricted to offline agents.');
        }

        return $next($request);
    }
}
