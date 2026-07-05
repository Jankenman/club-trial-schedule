<?php
// gas_cache.php

$gas_url = "https://script.google.com/macros/s/XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX/exec";
$cache_file = __DIR__ . "/club-trial-gas-cache.json";

// GASからデータを取得
$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, $gas_url);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_FOLLOWLOCATION, true); // GASのリダイレクト対策
$response = curl_exec($ch);
curl_close($ch);

if ($response) {
  // 取得したデータをファイルに保存
  file_put_contents($cache_file, $response);
  echo "Cache updated at: " . date("Y-m-d H:i:s");
} else {
  echo "Failed to fetch data.";
}
