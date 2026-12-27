<?php
require __DIR__.'/common.php';
request('GET','POST');
if ($_SERVER['REQUEST_METHOD']==='GET') ok(sql('SELECT player_id, nickname FROM players ORDER BY nickname')->fetchAll());
$n = body('nickname')['nickname'];
if (!is_string($n) || preg_match('/\p{C}/u', $n)) fail(400, 'NICKNAME', 'Use letters, numbers, spaces, underscores or hyphens.');
$n = trim($n, ' ');
if (!preg_match('/\A[\p{L}\p{N} _-]{2,24}\z/u', $n))
    fail(400, 'NICKNAME', 'Choose an adventure name with 2 to 24 letters, numbers, spaces, underscores or hyphens.');
try {
    sql('INSERT INTO players (nickname) VALUES (?)', [$n]);
} catch (PDOException $e) {
    if (duplicate($e)) fail(409, 'NAME_TAKEN', 'That explorer already exists. Choose them from the list.');
    throw $e;
}
ok(['player_id'=>(int)db()->lastInsertId(), 'nickname'=>$n], 201);
