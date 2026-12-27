<?php
require __DIR__.'/common.php';
request('GET','POST');
if ($_SERVER['REQUEST_METHOD']==='POST') {
    $id = body('player_id')['player_id'];
    if ($id !== null) {
        if (!is_int($id) || $id<=0) fail(400,'PLAYER','Choose an explorer from the list.');
        if (!sql('SELECT player_id FROM players WHERE player_id=?',[$id])->fetchColumn())
            fail(404,'PLAYER','This explorer could not be found.');
    }
    if (!session_regenerate_id(true)) fail(503, 'SESSION_OFFLINE', 'Please select your explorer again.');
    $_SESSION = ['player'=>$id,'token'=>bin2hex(random_bytes(32))];
}
ok(['player_id'=>$_SESSION['player'] ?? null,'token'=>$_SESSION['token']]);
