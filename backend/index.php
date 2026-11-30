<?php

declare(strict_types=1);

$router = require __DIR__ . '/bootstrap/index.php';

$requestUri = $_SERVER['REQUEST_URI'] ?? '/';
$requestPath = parse_url($requestUri, PHP_URL_PATH);

$basePath = str_replace(
    '\\',
    '/',
    dirname($_SERVER['SCRIPT_NAME'] ?? '/')
);

$basePath = rtrim($basePath, '/');

if (str_ends_with($basePath, '/index.php')) {
    $basePath = substr($basePath, 0, -10);
}

if (
    $basePath !== ''
    && strpos($requestPath, $basePath) === 0
) {
    $requestPath = substr($requestPath, strlen($basePath));
}

$router->dispatch(
    $_SERVER['REQUEST_METHOD'] ?? 'GET',
    $requestPath ?: '/'
);