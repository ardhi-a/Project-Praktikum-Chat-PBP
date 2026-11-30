<?php

declare(strict_types=1);

require_once __DIR__ . '/loadEnv.php';
require_once __DIR__ . '/response.php';

use Lib\Router;

$envPath = dirname(__DIR__) . '/.env';
if (is_file($envPath)) {
    \Lib\loadEnv($envPath);
}

spl_autoload_register(static function (string $class): void { 
    $prefixes = [
        'Controllers\\' => dirname(__DIR__) . '/Controllers/',
        'Lib\\' => dirname(__DIR__) . '/lib/',
        'Models\\' => dirname(__DIR__) . '/models/',
        'Firebase\\JWT\\' => dirname(__DIR__) . '/lib/php-jwt/src/',
    ];

    foreach ($prefixes as $prefix => $directory) {
        if (strncmp($class, $prefix, strlen($prefix)) !== 0) {
            continue;
        }

        $file = $directory . str_replace('\\', '/', substr($class, strlen($prefix))) . '.php';
        if (is_file($file)) {
            require $file;
        }

        return;
    }
});

$router = new Router();
$registerRoutes = require dirname(__DIR__) . '/routes/api.php';

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

$registerRoutes($router);

return $router;