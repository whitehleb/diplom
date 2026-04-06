<?php
$envContent = "USE_MYSQL=true\nMYSQL_DATABASE=u3473838_default\nMYSQL_USER=u3473838_default\nMYSQL_PASSWORD=Dp5zy2UyJ7b6fGuU\nMYSQL_HOST=localhost\n";
file_put_contents('../../django_app/.env', $envContent);
echo "Env written!";
?>
