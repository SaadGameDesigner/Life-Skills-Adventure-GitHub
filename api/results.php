<?php
require __DIR__.'/common.php';
request('POST');
$id = player();
$r = body('run_id','building_id','stars','mistakes','completed_units','total_units','unit_type');
$b = is_string($r['building_id']) ? catalog()[$r['building_id']] ?? null : null;
if (!$b || !is_string($r['run_id']) || !preg_match('/\A[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\z/', $r['run_id'])
    || !is_int($r['mistakes']) || $r['mistakes'] < 0 || $r['mistakes'] > 4294967295
    || $r['total_units'] !== $b['total'] || $r['completed_units'] !== $b['total'] || $r['unit_type'] !== $b['unit'])
    fail(400,'RESULT','The completed adventure details are invalid.');
$expected = $r['building_id']==='bus_station' || $r['mistakes']<=1 ? 3 : ($r['mistakes']<=4 ? 2 : 1);
if ($r['stars'] !== $expected) fail(400,'STARS','The stars do not match the adventure.');
session_write_close(); // Concurrent submissions are resolved by the unique run ID.
try {
    sql('INSERT INTO mission_results (player_id,run_id,building_id,stars,mistakes,completed_units,total_units,unit_type)
        VALUES (:player_id,:run_id,:building_id,:stars,:mistakes,:completed_units,:total_units,:unit_type)', $r+['player_id'=>$id]);
    ok(['result_id'=>(int)db()->lastInsertId()],201);
} catch (PDOException $e) {
    if (!duplicate($e)) throw $e;
    $existing = sql('SELECT * FROM mission_results WHERE run_id=?',[$r['run_id']])->fetch();
    foreach ($r+['player_id'=>$id] as $key=>$value) {
        if (!$existing || (string)$existing[$key] !== (string)$value)
            fail(409,'RUN_CONFLICT','This adventure was already recorded with different details.');
    }
    ok(['result_id'=>(int)$existing['result_id']]);
}
