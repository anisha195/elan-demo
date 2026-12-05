
$(document).ready(function () {

    const totalFrames = 6;
    const imagePath = "img/model/frame_";
    const extension = ".png";
    const sensitivity = 30;

    let currentFrame = 1;
    let lastX = 0;
    let isTouching = false;

    const $model = $("#modelImage");
    const $viewer = $("#modelViewer");

    // Preload images
    for (let i = 1; i <= totalFrames; i++) {
        const img = new Image();
        img.src = imagePath + String(i).padStart(2, "0") + extension;
    }

    // Change image frame
    function updateFrame(frame) {

        currentFrame =
            ((frame - 1 + totalFrames) % totalFrames) + 1;

        const frameNumber = String(currentFrame).padStart(2, "0");

        $model.attr("src", imagePath + frameNumber + extension);
    }

    // Rotate model based on horizontal movement
    function rotateModel(currentX) {

        const difference = currentX - lastX;

        if (Math.abs(difference) >= sensitivity) {

            const direction = difference > 0 ? 1 : -1;

            updateFrame(currentFrame + direction);

            lastX = currentX;
        }
    }

    // DESKTOP: Rotate on cursor movement without clicking
    $viewer.on("pointermove", function (event) {

        const pointer = event.originalEvent;

        if (pointer.pointerType === "mouse") {
            rotateModel(pointer.clientX);
        }

        // MOBILE: Rotate while finger is moving
        if (pointer.pointerType === "touch" && isTouching) {
            rotateModel(pointer.clientX);
        }
    });

    // Set starting position for desktop
    $viewer.on("pointerenter", function (event) {

        const pointer = event.originalEvent;

        if (pointer.pointerType === "mouse") {
            lastX = pointer.clientX;
        }
    });

    // MOBILE: Start finger interaction
    $viewer.on("pointerdown", function (event) {

        if (event.originalEvent.pointerType === "touch") {
            isTouching = true;
            lastX = event.originalEvent.clientX;
        }
    });

    // MOBILE: Stop finger interaction
    $viewer.on("pointerup pointercancel", function () {
        isTouching = false;
    });

    // =========================
    // PRODUCT FRAME ROTATION
    // =========================

    const productSequences = [
        {
            viewer: "#productViewer1",
            image: "#productImage1",
            frames: [
                "img/product/product%201/hang_01.png",
                "img/product/product%201/hg_11.png",
                "img/product/product%201/hg_12.png",
                "img/product/product%201/hg_13.png",
                "img/product/product%201/hg_14.png",
                "img/product/product%201/hg_15.png"
            ]
        },

        {
            viewer: "#productViewer2",
            image: "#productImage2",
            frames: [
                "img/product/product2/hang_2.png",
                "img/product/product2/hang_21.png",
                "img/product/product2/hang_22.png",
                "img/product/product2/hg_23.png",
                "img/product/product2/hg_24.png"
            ]
        }
    ];

    // Set up rotation separately for each product
    productSequences.forEach(function (product) {

        const $viewer = $(product.viewer);
        const $image = $(product.image);

        let currentFrame = 0;
        let lastX = 0;
        let isTouching = false;

        const sensitivity = 30;
        const totalFrames = product.frames.length;

        // Preload product frames
        product.frames.forEach(function (src) {
            const img = new Image();
            img.src = src;
        });

        // Change product image
        function updateProductFrame(index) {

            currentFrame =
                (index + totalFrames) % totalFrames;

            $image.attr("src", product.frames[currentFrame]);
        }

        // Rotate using horizontal movement
        function rotateProduct(currentX) {

            const difference = currentX - lastX;

            if (Math.abs(difference) >= sensitivity) {

                const direction = difference > 0 ? 1 : -1;

                updateProductFrame(currentFrame + direction);

                lastX = currentX;
            }
        }

        // Desktop cursor interaction
        $viewer.on("pointerenter", function (event) {

            const pointer = event.originalEvent;

            if (pointer.pointerType === "mouse") {
                lastX = pointer.clientX;
            }
        });

        $viewer.on("pointermove", function (event) {

            const pointer = event.originalEvent;

            if (pointer.pointerType === "mouse") {
                rotateProduct(pointer.clientX);
            }

            if (pointer.pointerType === "touch" && isTouching) {
                rotateProduct(pointer.clientX);
            }
        });

        // Mobile touch interaction
        $viewer.on("pointerdown", function (event) {

            if (event.originalEvent.pointerType === "touch") {
                isTouching = true;
                lastX = event.originalEvent.clientX;
            }
        });

        $viewer.on("pointerup pointercancel", function () {
            isTouching = false;
        });

    });

    // =================================
    // ABOUT US — SCROLL FRAME ANIMATION
    // =================================

    const storyFrames = [
        "img/footer/fit_1.png",
        "img/footer/fit_2.png",
        "img/footer/fit_3.png",
        "img/footer/fit_4.png",
        "img/footer/fit_5.png",
        "img/footer/fit_6.png",
        "img/footer/fit_7.png"
    ];

    const $storySection = $(".brand-story");
    const $storyImage = $("#storyFrame");
    const $storyCopies = $(".story-copy");
    const $storyCounter = $("#storyCounter");
    const $storyProgress = $("#storyProgressBar");
    const $storyAbout = $("#storyAbout");

    let currentStoryFrame = -1;

    // Preload all images
    storyFrames.forEach(function (src) {
        const image = new Image();
        image.src = src;
    });

    // Change frame and story text
    function showStoryFrame(index) {

        if (index === currentStoryFrame) {
            return;
        }

        currentStoryFrame = index;

        // Update background image
        $storyImage.css("opacity", 0);

        setTimeout(function () {
            $storyImage.attr("src", storyFrames[index]);
            $storyImage.css("opacity", 1);
        }, 150);

        // Update paragraph and heading
        $storyCopies.removeClass("active");

        $('.story-copy[data-story="' + index + '"]')
            .addClass("active");

        // Show About Us on the last frame
        if (index === 6) {
            $storyAbout.addClass("visible");
        } else {
            $storyAbout.removeClass("visible");
        }

        // Update frame counter
        $storyCounter.text(
            String(index + 1).padStart(2, "0") + " / 07"
        );

        // Update progress
        $storyProgress.css(
            "width",
            ((index + 1) / storyFrames.length * 100) + "%"
        );
    }

    // Calculate scroll progress
    function updateBrandStory() {

        if (!$storySection.length) {
            return;
        }

        const sectionTop = $storySection.offset().top;
        const sectionHeight = $storySection.outerHeight();
        const viewportHeight = $(window).height();

        const scrollDistance = sectionHeight - viewportHeight;

        if (scrollDistance <= 0) {
            return;
        }

        const scrollPosition =
            $(window).scrollTop() - sectionTop;

        let progress = scrollPosition / scrollDistance;

        progress = Math.max(0, Math.min(1, progress));

        const frameIndex = Math.min(
            storyFrames.length - 1,
            Math.floor(progress * storyFrames.length)
        );

        showStoryFrame(frameIndex);
    }

    // Listen for page scrolling
    $(window).on("scroll resize", updateBrandStory);

    // Initial setup
    updateBrandStory();



});
