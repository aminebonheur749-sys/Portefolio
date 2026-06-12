<?php include "config/db.php"; ?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Mes Voyages</title>

    <!-- CSS -->
    <link rel="stylesheet" href="assets/hero-video.css">
    <link rel="stylesheet" href="assets/gallery.css">
    <link rel="stylesheet" href="assets/voyage.css">

    <!-- CSS message voyage -->
    <style>
        body {
            background: linear-gradient(180deg, #f7f9fc, #eef2f7);
        }

        .voyage-message {
            max-width: 900px;
            margin: 80px auto 60px;
            padding: 40px 30px;
            background: rgba(255, 255, 255, 0.85);
            border-radius: 20px;
            text-align: center;
            box-shadow: 0 20px 50px rgba(0,0,0,0.08);
            backdrop-filter: blur(6px);
        }

        .voyage-message h2 {
            font-size: 28px;
            margin-bottom: 20px;
            color: #1e293b;
        }

        .voyage-message h2::after {
            content: "";
            display: block;
            width: 70px;
            height: 3px;
            margin: 15px auto 0;
            background: linear-gradient(90deg, #0f2027, #2c5364);
            border-radius: 10px;
        }

        .voyage-message p {
            font-size: 17px;
            line-height: 1.9;
            color: #475569;
        }

        @media (max-width: 768px) {
            .voyage-message {
                margin: 60px 20px;
                padding: 30px 20px;
            }

            .voyage-message h2 {
                font-size: 24px;
            }

            .voyage-message p {
                font-size: 16px;
            }
        }
    </style>
</head>

<body>

<?php include "includes/header.php"; ?>

<section class="page-hero">
    <h1>Mes Voyages</h1>
    <p>Moments, découvertes et expériences personnelles</p>
</section>

<!-- ✅ MESSAGE VOYAGE -->

<section class="gallery-container">

    <div class="media-card">
        <img src="image/oran.jpg" alt="Oran">
        <span>Oran</span>
    </div>

    <div class="media-card">
        <img src="image/cair.webp" alt="Le Caire">
        <span>Le Caire, Égypte</span>
    </div>

    <div class="media-card">
        <img src="image/alger.webp" alt="Alger">
        <span>Alger</span>
    </div>

    <div class="media-card">
        <img src="image/cameroun.webp" alt="Cameroun">
        <span>Cameroun</span>
    </div>

    <div class="media-card">
        <img src="image/Bejaîa.webp" alt="Bejaïa">
        <span>Bejaïa</span>
    </div>

    <div class="media-card">
        <img src="image/annaba.webp" alt="Annaba">
        <span>Annaba</span>
    </div>
<div class="media-card">
        <img src="image/setif.jpg" alt="Setif">
        <span>setif</span>
    </div>

    <div class="media-card">
        <img src="image/constantine.jpg" alt="constantine">
        <span>Constantine</span>
    </div>
</section>
<section class="voyage-message">
    <h2>Souvenirs de voyage</h2>
    <p>
        Chaque image représente un moment unique capturé lors de mes voyages.
        Ces lieux racontent des histoires de découvertes culturelles,
        de paysages mémorables et d’expériences humaines qui ont enrichi
        ma vision du monde.
    </p>
</section>


<?php include "includes/footer.php"; ?>

</body>
</html>
