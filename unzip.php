<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);

$zip = new ZipArchive;

// Unzip backend
$res = $zip->open('../../backend.zip');
if ($res === TRUE) {
    if (!file_exists('../../django_app')) {
        mkdir('../../django_app');
    }
    $zip->extractTo('../../django_app');
    $zip->close();
    echo "Backend extracted!\n";
} else {
    echo "failed to extract backend\n";
}

// Unzip frontend
$resFront = $zip->open('frontend.zip');
if ($resFront === TRUE) {
    $zip->extractTo('./');
    $zip->close();
    echo "Frontend extracted!\n";
} else {
    echo "failed to extract frontend\n";
}
?>
