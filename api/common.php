<?php
declare(strict_types=1);
ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function reply(int $status, array $body): never {
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
    exit;
}
function fail(int $status, string $code, string $message): never {
    reply($status, ['success'=>false, 'error'=>['code'=>$code, 'message'=>$message]]);
}
function ok(mixed $data, int $status = 200): never {
    reply($status, ['success'=>true, 'data'=>$data]);
}
set_exception_handler(function(Throwable $e) {
    error_log('Little Town API: '.get_class($e).' code '.$e->getCode());
    fail(500, 'INTERNAL', 'Your adventure book could not be opened.');
});

function request(string ...$methods): void {
    if (!in_array($_SERVER['REMOTE_ADDR'] ?? '', ['127.0.0.1','::1'], true))
        fail(403, 'LOCAL_ONLY', 'Open the game on this computer.');
    if (!in_array($_SERVER['REQUEST_METHOD'], $methods, true)) {
        header('Allow: '.implode(', ', $methods));
        fail(405, 'METHOD', 'That action is unavailable.');
    }
    $secure = !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off';
    session_name('little_town');
    ini_set('session.use_strict_mode', '1');
    session_set_cookie_params(['path'=>rtrim(str_replace('\\', '/', dirname(dirname($_SERVER['SCRIPT_NAME']))), '/').'/', 'httponly'=>true,
        'secure'=>$secure, 'samesite'=>'Strict']);
    if (!session_start()) fail(503, 'SESSION_OFFLINE', 'Your adventure book is unavailable. You can still play as Guest.');
    $_SESSION['token'] ??= bin2hex(random_bytes(32));
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        $origin = $_SERVER['HTTP_ORIGIN'] ?? null;
        if (($origin !== null && $origin !== ($secure ? 'https://' : 'http://').$_SERVER['HTTP_HOST'])
            || !hash_equals($_SESSION['token'], $_SERVER['HTTP_X_CSRF_TOKEN'] ?? ''))
            fail(403, 'SESSION_CHANGED', 'Please select your explorer again.');
    }
}
function body(string ...$keys): array {
    if (strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0])) !== 'application/json')
        fail(400, 'JSON', 'Please send a JSON object.');
    $raw = file_get_contents('php://input', false, null, 0, 4097);
    $value = strlen($raw) <= 4096 ? json_decode($raw, false, 8) : null;
    if (!$value instanceof stdClass) fail(400, 'JSON', 'Please send a small JSON object.');
    $data = (array)$value;
    if (array_diff(array_keys($data), $keys) || array_diff($keys, array_keys($data)))
        fail(400, 'FIELDS', 'Some adventure details are missing or unexpected.');
    return $data;
}
function db(): PDO {
    static $pdo;
    if ($pdo) return $pdo;
    try {
        $file = getenv('LSA_DB_CONFIG') ?: dirname($_SERVER['DOCUMENT_ROOT']).'/lsa-private/database.json';
        $c = json_decode(@file_get_contents($file) ?: '', true, 8, JSON_THROW_ON_ERROR);
        $pdo = new PDO("mysql:host={$c['host']};port={$c['port']};dbname=life_skills_adventure;charset=utf8mb4",
            $c['user'], $c['password'], [PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_EMULATE_PREPARES=>false, PDO::ATTR_DEFAULT_FETCH_MODE=>PDO::FETCH_ASSOC,
            PDO::ATTR_TIMEOUT=>2]);
        $pdo->exec("SET time_zone = '+00:00'");
        return $pdo;
    } catch (Throwable $e) {
        fail(503, 'DATABASE_OFFLINE', 'Your adventure book is unavailable. You can still play as Guest.');
    }
}
function player(): int {
    $id = $_SESSION['player'] ?? null;
    if (!$id) fail(401, 'SELECT_PLAYER', 'Please select your explorer.');
    if ((string)$id !== ($_SERVER['HTTP_X_EXPLORER'] ?? ''))
        fail(403, 'SESSION_CHANGED', 'Please select your explorer again.');
    return $id;
}
function sql(string $query, array $params=[]): PDOStatement {
    $stmt = db()->prepare($query);
    $stmt->execute($params);
    return $stmt;
}
function duplicate(PDOException $e): bool { return ($e->errorInfo[1] ?? null) === 1062; }
function catalog(): array {
    return json_decode(file_get_contents(__DIR__.'/../backend/buildings.json'), true, 8, JSON_THROW_ON_ERROR);
}
