<?php include "config/db.php"; ?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Portfolio</title>
    <link rel="stylesheet" href="assets/style.css">
</head>
<body>

<?php include "includes/header.php"; ?>

<section class="portfolio-section">
    <h2 class="section-title">Mon Portfolio</h2>
    <p class="section-subtitle">Quelques projets réalisés</p>

    <div class="portfolio-grid">

        <!-- PROJET 1 -->
      <a href="calculator/menu.html" class="project-link">
    <div class="project-card">
        <div class="project-image">
            <span>La Calculatrice</span>
        </div>
        <div class="project-content">
            <h3>Calculatrice Scientifique & Graphique</h3>
            <p>Application web avec calculatrice scientifique et graphique intégrées.</p>
            <span class="tech">HTML • CSS • JS</span>
        </div>
    </div>
</a>


        <!-- PROJET 2 -->
        <div class="project-card">
            <div class="project-image">
                <span>Projet 2</span>
            </div>
            <div class="project-content">
                <h3>Application de Connexion</h3>
                <p>Système Login / Sign Up avec gestion des utilisateurs.</p>
                <span class="tech">PHP • MySQL • MySQLi</span>
            </div>
        </div>

        <!-- PROJET 3 -->
        <div class="project-card">
            <div class="project-image">
                <span>Projet 3</span>
            </div>
            <div class="project-content">
                <h3>Dashboard Admin</h3>
                <p>Interface admin simple avec gestion de contenu.</p>
                <span class="tech">PHP • JS • CSS</span>
            </div>
        </div>

    </div>
</section>

<?php include "includes/footer.php"; ?>
</body>
</html>