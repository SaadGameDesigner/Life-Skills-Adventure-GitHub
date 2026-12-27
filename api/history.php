<?php
require __DIR__.'/common.php';
request('GET');
ok(sql("SELECT building_id, stars, mistakes, completed_units, total_units, unit_type,
    DATE_FORMAT(completed_at, '%Y-%m-%dT%H:%i:%sZ') AS completed_at
    FROM mission_results WHERE player_id=? ORDER BY completed_at DESC, result_id DESC LIMIT 20",[player()])->fetchAll());
