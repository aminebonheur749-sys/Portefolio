<?php
session_start();
include "config/db.php";

if (!isset($_SESSION['user'])) {
    header("Location: login.php");
    exit;
}

$user = $_SESSION['user'];

/* STATS */
$totalUsers = $conn->query("SELECT COUNT(*) total FROM users")->fetch_assoc()['total'];
$totalProjects = 6; // statique pour l’instant
$totalMessages = $conn->query("SELECT COUNT(*) total FROM messages")->fetch_assoc()['total'];
?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Dashboard</title>
    <link rel="stylesheet" href="assets/dashboard.css">
</head>
<body>

<div class="dashboard">

    <!-- SIDEBAR -->
    <aside class="sidebar">
        <h2>Dashboard</h2>
        <nav>
            <a href="index.php">Accueil</a>
            <a href="messages.php">Messages</a>

            <?php if ($user['role'] === 'admin'): ?>
                <a href="users.php">Utilisateurs</a>
            <?php endif; ?>

            <a href="logout.php" class="logout">Déconnexion</a>
        </nav>

        <button id="themeToggle">🌙 Mode sombre</button>
    </aside>

    <!-- CONTENU -->
    <main class="main-content">

        <header class="topbar">
            <h1>Bienvenue, <?= htmlspecialchars($user['name']) ?></h1>
            <p><?= $user['role'] === 'admin' ? 'Administrateur' : 'Utilisateur' ?></p>
        </header>

        <!-- STATS -->
        <section class="stats">
            <div class="card">
                <h3>Utilisateurs</h3>
                <p><?= $totalUsers ?></p>
            </div>

            <div class="card">
                <h3>Projets</h3>
                <p><?= $totalProjects ?></p>
            </div>

            <div class="card">
                <h3>Messages</h3>
                <p><?= $totalMessages ?></p>
            </div>
        </section>

    </main>
</div>

<script src="assets/dashboard.js"></script>
</body>
</html>
