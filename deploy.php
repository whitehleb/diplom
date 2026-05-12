<?php
$base = '/var/www/u3473838/data/www/xn----btbbelpmbe0ahb0a.xn--p1ai';
$django_dist = '/var/www/u3473838/data/django_app/dist';

// Clean old assets before extracting new ones
echo "Cleaning old assets...\n";
shell_exec("rm -rf {$base}/assets/");
shell_exec("rm -f {$base}/index.html");

// Extract frontend zip to www root
echo "Extracting frontend to www...\n";
shell_exec("unzip -o {$base}/frontend.zip -d {$base}/");

// Copy nested dist/* to root if needed
shell_exec("cp -r {$base}/dist/* {$base}/ 2>/dev/null");
shell_exec("rm -rf {$base}/dist/ 2>/dev/null");

// Extract frontend zip to django_app/dist
echo "Extracting frontend to django dist...\n";
shell_exec("mkdir -p {$django_dist}");
shell_exec("rm -rf {$django_dist}/assets/");
shell_exec("unzip -o {$base}/frontend.zip -d {$django_dist}/");
shell_exec("cp -r {$django_dist}/dist/* {$django_dist}/ 2>/dev/null");

// Run collectstatic
echo "Collectstatic:\n";
echo shell_exec('cd /var/www/u3473838/data/django_app && /var/www/u3473838/data/django_app/venv/bin/python manage.py collectstatic --noinput');

echo "\nDone!";
?>
