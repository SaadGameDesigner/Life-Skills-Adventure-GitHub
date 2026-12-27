<?php
require __DIR__.'/common.php';
request('GET');
sql('SELECT 1 FROM players LIMIT 1');
ok(['database'=>'available']);
