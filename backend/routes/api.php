<?php

declare(strict_types=1);

use Controllers\UserController;
use Controllers\AuthController;
use Controllers\ChatController;
use Controllers\AccountController;
use Controllers\ContactsController;
use Lib\Router;
use function Lib\responseJson;
use Lib\DB;

return static function (Router $router): void {
    $router->get('/api/health', static function (): void {
        // check database connection
        try {
            $db = DB::getInstance();
            $db->query('SELECT 1');
        } catch (\PDOException $e) {
            responseJson(data: ['ok' => false, 'database' => false], message: 'Database connection failed: ' . $e->getMessage(), statusCode: 500);
            return;
        }
        responseJson(data: ['ok' => true, 'database' => true], message: 'API is running');
    });

    $router->get('/api/me', static function (): void {
        $payload = \Lib\JWTAuth::authenticate();
    
        responseJson(
            data: [
                'user_id' => $payload['sub'],
            ],
            statusCode: 200,
            message: 'Token is valid'
        );
    });

    $router->post('/api/users', [UserController::class, 'register']);
    $router->post('/api/chat/image', [ChatController::class, 'uploadImage']);
    $router->post('/api/login', [AuthController::class, 'login']);
    $router->post('/api/chat/send', [ChatController::class, 'sendMessage']);
    $router->get('/api/chat/messages', [ChatController::class, 'getMessages']);

    // Contacts CRUD
    $router->get('/api/contacts', [ContactsController::class, 'index']);
    $router->post('/api/contacts', [ContactsController::class, 'store']);
    $router->put('/api/contacts', [ContactsController::class, 'update']);
    $router->delete('/api/contacts', [ContactsController::class, 'destroy']);

    $router->delete('/api/account', [AccountController::class, 'destroy']);
};
