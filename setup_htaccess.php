<?php
$htaccess = "PassengerEnabled on\nPassengerAppRoot /var/www/u3473838/data/django_app\nPassengerAppType wsgi\nPassengerStartupFile passenger_wsgi.py\n";
file_put_contents('.htaccess', $htaccess);
echo "htaccess written!";
?>
