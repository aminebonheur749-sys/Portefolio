<?php include "config/db.php"; ?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Galerie</title>
    <link rel="stylesheet" href="assets/gallery.css">
    <link rel="stylesheet" href="assets/hero-video.css">
    <head>
    <meta charset="UTF-8">
    <title>Galerie</title>

    <link rel="stylesheet" href="assets/gallery.css">
    <link rel="stylesheet" href="assets/hero-video.css">

    <!-- ✅ CSS DESCRIPTION GALERIE -->
    <style>
        .gallery-description {
            max-width: 900px;
            margin: 100px auto 80px;
            padding: 0 24px;
            text-align: center;
        }

        .gallery-description p {
            font-size: 18px;
            line-height: 1.9;
            color: #444;
            font-weight: 400;
            position: relative;
        }

        .gallery-description p::before {
            content: "";
            display: block;
            width: 80px;
            height: 3px;
            background: linear-gradient(90deg, #0f2027, #2c5364);
            margin: 0 auto 25px;
            border-radius: 10px;
        }

        @media (max-width: 768px) {
            .gallery-description p {
                font-size: 16px;
            }
        }
    </style>
</head>

</head>
<body>

<?php include "includes/header.php"; ?>

<section class="page-hero">
    <h1>Galerie</h1>
    <p>Photos & vidéos sélectionnées</p>
</section>

<section class="gallery-container">

    <!-- IMAGES -->
         <div class="media-card"><img src="image/image info.jpg"></div>
    <div class="media-card"><img src="image/e.jpg"></div>
    <div class="media-card"><img src="image/a.jpg"></div>
    <div class="media-card"><img src="image/c.jpg"></div>
    <div class="media-card"><img src="image/d.jpg"></div>
    <div class="media-card"><img src="image/f.jpg" alt="amine"></div>
        <div class="media-card"><img src="image/image2.jpg"></div>
<div class="media-card"><img src="image/b.jpg"></div>
    <!-- VIDÉOS 
    <div class="media-card video">
        <video controls>
            <source src="video/video1.mp4" type="video/mp4">
        </video>
    </div>

    <div class="media-card video">
        <video controls>
            <source src="video/video2.mp4" type="video/mp4">
        </video>
    </div>-->

</section>
<section class="gallery-description">
    <p>
        Cette galerie présente une sélection de projets et de visuels
        réalisés dans le cadre de mon parcours en développement web
        et design digital.
    </p>
</section>


<?php include "includes/footer.php"; ?>

</body>
</html>
