<?php
session_start();
include "config/db.php";

if (!isset($_SESSION['user'])) {
    header("Location: login.php");
    exit;
}

$messages = $conn->query("SELECT * FROM messages ORDER BY created_at DESC");
?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Messages</title>
    <link rel="stylesheet" href="assets/dashboard.css">
</head>
<body>

<div class="dashboard">
    <aside class="sidebar">
        <a href="dashboard.php">⬅ Retour</a>
    </aside>

    <main class="main-content">
        <h1>Messages reçus</h1>

        <?php while ($msg = $messages->fetch_assoc()): ?>
            <div class="message-card">
                <h4><?= htmlspecialchars($msg['name']) ?> (<?= $msg['email'] ?>)</h4>
                <p><?= nl2br(htmlspecialchars($msg['message'])) ?></p>
                <small><?= $msg['created_at'] ?></small>
            </div>
        <?php endwhile; ?>
    </main>
</div>

</body>
</html>
