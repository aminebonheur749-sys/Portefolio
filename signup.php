<?php
include "config/db.php";

if ($_SERVER["REQUEST_METHOD"] === "POST") {

    $name = trim($_POST['name']);
    $email = trim($_POST['email']);
    $password = password_hash($_POST['password'], PASSWORD_DEFAULT);

    // Vérifier si email existe déjà
    $check = $conn->prepare("SELECT id FROM users WHERE email = ?");
    $check->bind_param("s", $email);
    $check->execute();
    $check->store_result();

    if ($check->num_rows > 0) {
        $error = "Cet email existe déjà";
    } else {
        // Insérer utilisateur
        $stmt = $conn->prepare(
            "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, 'user')"
        );
        $stmt->bind_param("sss", $name, $email, $password);
        $stmt->execute();

        // Créer session utilisateur
        $_SESSION['user'] = [
            'name' => $name,
            'email' => $email,
            'role' => 'user'
        ];

        header("Location: dashboard.php");
        exit;
    }
}
?>

<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Inscription</title>
    <link rel="stylesheet" href="assets/style.css">
</head>
<body class="auth-body">

<div class="auth-container">
    <h2>Créer un compte</h2>
    <p class="subtitle">Rejoignez AMINE BONHEUR</p>

    <form method="POST">

        <div class="input-group">
            <input type="text" name="name" placeholder="Nom complet" required>
        </div>

        <div class="input-group">
            <input type="email" name="email" placeholder="Adresse email" required>
        </div>

        <div class="input-group">
            <input type="password" name="password" placeholder="Mot de passe" required>
        </div>

        <button type="submit" class="btn-primary">Créer un compte</button>

        <?php if(isset($error)): ?>
            <p class="error"><?= $error ?></p>
        <?php endif; ?>

    </form>

    <p class="switch">
        Déjà un compte ?
        <a href="login.php">Se connecter</a>
    </p>
</div>

</body>
</html>
