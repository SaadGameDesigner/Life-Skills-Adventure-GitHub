<?php
require __DIR__.'/common.php';
request('GET');
ok(sql("SELECT building_id, MAX(stars) AS best, COUNT(*) AS attempts,
    DATE_FORMAT(MAX(completed_at), '%Y-%m-%dT%H:%i:%sZ') AS latest
    FROM mission_results WHERE player_id=? GROUP BY building_id", [player()])->fetchAll());
