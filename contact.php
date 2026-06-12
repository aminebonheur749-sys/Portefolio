<?php
include "config/db.php";

$success = "";
$error = "";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $name = trim($_POST['name']);
    $email = trim($_POST['email']);
    $message = trim($_POST['message']);

    if ($name && $email && $message) {
        $stmt = $conn->prepare(
            "INSERT INTO messages (name, email, message) VALUES (?, ?, ?)"
        );
        $stmt->bind_param("sss", $name, $email, $message);

        if ($stmt->execute()) {
            $success = "Votre message a bien été envoyé ✔️";
        } else {
            $error = "Erreur lors de l’envoi du message.";
        }
    } else {
        $error = "Tous les champs sont obligatoires.";
    }
}
?>

<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Contact</title>
    <link rel="stylesheet" href="assets/style.css">
</head>
<body>

<?php include "includes/header.php"; ?>

<section class="contact-section">
    <h2>Contactez-moi</h2>
    <p>Un projet, une question ou une collaboration ?</p>

    <?php if($success): ?>
        <p class="success"><?= $success ?></p>
    <?php endif; ?>

    <?php if($error): ?>
        <p class="error"><?= $error ?></p>
    <?php endif; ?>

    <form class="contact-form" method="POST">
        <input type="text" name="name" placeholder="Votre nom" required>
        <input type="email" name="email" placeholder="Votre email" required>
        <textarea name="message" placeholder="Votre message" required></textarea>
        <button type="submit">Envoyer</button>
    </form>

    <div class="contact-info">
        <p>📧 Email : <strong>aminebonheur@gmail.com</strong></p>
        <a class="gmail-btn"
           href="https://mail.google.com/mail/?view=cm&fs=1&to=aminebonheur@gmail.com"
           target="_blank">
            Me contacter via Gmail
        </a>
    </div>
</section>

<?php include "includes/footer.php"; ?>
</body>
</html>
