<?php include "config/db.php"; ?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Amine Bonheur | Développeur Web</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <!-- CSS -->
    <link rel="stylesheet" href="index.css">
</head>
<body>

<?php include "includes/header.php"; ?>

<!-- ===== SLIDER ACCUEIL ===== -->
<section class="slider">

    <div class="slides">

        <!-- SLIDE 1 -->
        <div class="slide active" style="background-image: url('image/image1.jpg');">
            <div class="slide-content">
                <h1>Sites Web Modernes</h1>
                <p>Design professionnel • Performance • Sécurité</p>
                <a href="portfolio.php" class="cta">Voir mes projets</a>
            </div>
        </div>

        <!-- SLIDE 2 -->
        <div class="slide" style="background-image: url('image/image2.jpg');">
            <div class="slide-content">
                <h1>UI / UX Design</h1>
                <p>Interfaces élégantes et expérience fluide</p>
                <a href="contact.php" class="cta">Discuter d’un projet</a>
            </div>
        </div>

        <!-- SLIDE 3 -->
        <div class="slide" style="background-image: url('image/image info.jpg');">
            <div class="slide-content">
                <h1>Applications Web</h1>
                <p>PHP • MySQL • JavaScript • Sécurité</p>
                <a href="signup.php" class="cta">Créer un compte</a>
            </div>
        </div>

    </div>

    <!-- BOUTONS OR -->
    <button class="nav prev">&#10094;</button>
    <button class="nav next">&#10095;</button>
</section>

<!-- ===== SERVICES ===== -->
<section class="services">
    <h2>Ce que je fais</h2>
    <p class="subtitle">Mes domaines d’expertise</p>

    <div class="services-grid">
        <div class="service-card">
            <h3>Développement Web</h3>
            <p>Sites modernes, rapides et sécurisés.</p>
        </div>

        <div class="service-card">
            <h3>UI / UX Design</h3>
            <p>Design élégant et expérience utilisateur optimale.</p>
        </div>

        <div class="service-card">
            <h3>Applications Web</h3>
            <p>Solutions dynamiques avec PHP & MySQL.</p>
        </div>
    </div>
</section>

<!-- ===== CALL TO ACTION ===== -->
<section class="cta-section">
    <h2>Un projet en tête ?</h2>
    <p>Contactez-moi et construisons quelque chose de professionnel.</p>
    <a href="contact.php" class="cta big">Me contacter</a>
</section>

<?php include "includes/footer.php"; ?>

<script src="assets/script.js"></script>
</body>
</html>
