<?php
include "config/db.php";

if ($_POST) {
    $email = $_POST['email'];
    $pass = $_POST['password'];

    $res = $conn->query("SELECT * FROM users WHERE email='$email'");
    $user = $res->fetch_assoc();

    if ($user && password_verify($pass, $user['password'])) {
        $_SESSION['user'] = $user;
        header("Location: dashboard.php");
        exit;
    } else {
        $error = "Email ou mot de passe incorrect";
    }
}
?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Connexion</title>
    <link rel="stylesheet" href="assets/style.css">
</head>
<body class="auth-body">

<div class="auth-container">
    <h2>Connexion</h2>
    <p class="subtitle">Accédez à votre espace</p>

    <form method="POST">
        <div class="input-group">
            <input type="email" name="email" placeholder="Adresse email" required>
        </div>

        <div class="input-group">
            <input type="password" name="password" placeholder="Mot de passe" required>
        </div>

        <button type="submit" class="btn-primary">Se connecter</button>

        <?php if(isset($error)): ?>
            <p class="error"><?= $error ?></p>
        <?php endif; ?>
    </form>

    <p class="switch">
        Pas de compte ?
        <a href="signup.php">Créer un compte</a>
    </p>
</div>

</body>
</html>
