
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
    // COLLECTION FILTERS
    // =========================

    const collectionProducts = [
        {
            name: "Amber Wrap Jumpsuit",
            category: "jumpsuit",
            tag: "THE STATEMENT EDIT",
            image: "img/product/pr_1.png",
            alt: "Amber wrap jumpsuit with a belted waist",
            order: 10
        },
        {
            name: "Emerald Wrap Dress",
            category: "dress",
            tag: "OCCASIONWEAR",
            image: "img/product/pr_2.png",
            alt: "Emerald green wrap dress",
            order: 9
        },
        {
            name: "Cityline Trench Set",
            category: "tailoring",
            tag: "THE CITY EDIT",
            image: "img/product/pr_3.png",
            alt: "Sand trench coat and matching trousers",
            order: 8
        },
        {
            name: "After Hours Suit",
            category: "tailoring",
            tag: "TIMELESS TAILORING",
            image: "img/product/pr_4.png",
            alt: "Navy tailored suit with a white shirt",
            order: 7
        },
        {
            name: "Blush Satin Pairing",
            category: "separates",
            tag: "SOFT STRUCTURE",
            image: "img/product/pr_5.png",
            alt: "Blush satin shirt with ivory wide-leg trousers",
            order: 6
        },
        {
            name: "Noir Pleated Dress",
            category: "dress",
            tag: "AFTER-DARK FAVOURITE",
            image: "img/product/pr_6.png",
            alt: "Black high-neck pleated midi dress",
            order: 5
        },
        {
            name: "The Weekend Denim Dress",
            category: "dress",
            tag: "EVERYDAY EASE",
            image: "img/product/pr_7.png",
            alt: "Blue belted denim shirt dress",
            order: 4
        },
        {
            name: "Rosewater Co-ord",
            category: "separates",
            tag: "THE SOFT EDIT",
            image: "img/product/pr_8.png",
            alt: "Rose blouse with white wide-leg trousers",
            order: 3
        },
        {
            name: "Off-Duty Denim Edit",
            category: "separates",
            tag: "OFF-DUTY",
            image: "img/product/pr_9.png",
            alt: "Blue striped shirt with relaxed denim jeans",
            order: 2
        },
        {
            name: "Lavender Bloom Maxi",
            category: "dress",
            tag: "OCCASIONWEAR",
            image: "img/product/pr_10.png",
            alt: "Lavender floral maxi dress with a cream cardigan",
            order: 1
        }
    ];

    const collectionCategoryLabels = {
        dress: "DRESSES",
        tailoring: "TAILORING",
        separates: "SEPARATES",
        jumpsuit: "ONE-PIECE"
    };

    function renderCollectionProducts(products, container) {
        const cardTemplate = document.getElementById("collectionCardTemplate");

        products.forEach(function (product) {
            const card = cardTemplate.content.firstElementChild.cloneNode(true);
            const image = card.querySelector("[data-product-image]");
            const saveButton = card.querySelector(".save-piece");
            const enquireLink = card.querySelector(".product-enquire");

            card.dataset.name = product.name;
            card.dataset.category = product.category;
            card.dataset.order = product.order;
            image.src = product.image;
            image.alt = product.alt;
            card.querySelector("[data-product-tag]").textContent = product.tag;
            card.querySelector("[data-product-category]").textContent =
                collectionCategoryLabels[product.category];
            card.querySelector("[data-product-name]").textContent = product.name;
            saveButton.setAttribute("aria-label", "Save " + product.name);
            enquireLink.dataset.product = product.name;
            container.append(card);
        });
    }

    const $collectionGrid = $("#collectionGrid");
    renderCollectionProducts(collectionProducts, $collectionGrid);
    const $collectionCards = $collectionGrid.find(".collection-card");
    const $categoryButtons = $(".category-button");
    const $styleFilters = $(".style-filter input");
    const $collectionSearch = $("#collectionSearch");
    const $collectionSort = $("#collectionSort");
    const savedPieces = new Set();
    let activeCategory = "all";

    function updateCollection() {
        const searchTerm = $collectionSearch.val().trim().toLowerCase();
        const selectedStyles = $styleFilters
            .filter(":checked")
            .map(function () {
                return this.value;
            })
            .get();
        const sortMode = $collectionSort.val();
        const cards = $collectionCards.get();

        cards.sort(function (first, second) {
            if (sortMode === "name-asc") {
                return first.dataset.name.localeCompare(second.dataset.name);
            }

            if (sortMode === "name-desc") {
                return second.dataset.name.localeCompare(first.dataset.name);
            }

            return Number(second.dataset.order) - Number(first.dataset.order);
        });

        cards.forEach(function (card) {
            const name = card.dataset.name.toLowerCase();
            const category = card.dataset.category;
            const matchesCategory = activeCategory === "all" ||
                (activeCategory === "saved" ? savedPieces.has(card.dataset.name) : category === activeCategory);
            const matchesStyle = selectedStyles.length === 0 || selectedStyles.includes(category);
            const matchesSearch = name.includes(searchTerm);

            card.hidden = !(matchesCategory && matchesStyle && matchesSearch);
            $collectionGrid.append(card);
        });

        const visibleCount = cards.filter(function (card) {
            return !card.hidden;
        }).length;

        $("#collectionResultCount").text(
            visibleCount + (visibleCount === 1 ? " piece" : " pieces") + " in the collection"
        );
        $("#collectionEmpty").prop("hidden", visibleCount > 0);
    }

    $categoryButtons.on("click", function () {
        activeCategory = this.dataset.category;

        $categoryButtons
            .removeClass("active")
            .attr("aria-pressed", "false");

        $(this)
            .addClass("active")
            .attr("aria-pressed", "true");

        updateCollection();
    });

    $styleFilters.on("change", updateCollection);
    $collectionSearch.on("input", updateCollection);
    $collectionSort.on("change", updateCollection);

    $collectionGrid.on("click", ".save-piece", function () {
        const card = this.closest(".collection-card");
        const name = card.dataset.name;
        const isSaved = !savedPieces.has(name);

        if (isSaved) {
            savedPieces.add(name);
        } else {
            savedPieces.delete(name);
        }

        this.setAttribute("aria-pressed", String(isSaved));
        this.setAttribute(
            "aria-label",
            isSaved ? "Remove " + name + " from saved pieces" : "Save " + name
        );
        this.textContent = isSaved ? "♥" : "♡";
        $("#savedCount").text(savedPieces.size);
        updateCollection();
    });

    $collectionGrid.on("click", ".product-enquire", function () {
        $("#enquiryRequirement").val(
            "I’m interested in the " + this.dataset.product + ". Please share more details, availability and sizing."
        );
    });

    $("#resetCollectionFilters").on("click", function () {
        activeCategory = "all";
        $collectionSearch.val("");
        $collectionSort.val("featured");
        $styleFilters.prop("checked", false);
        $categoryButtons
            .removeClass("active")
            .attr("aria-pressed", "false");
        $categoryButtons.filter('[data-category="all"]')
            .addClass("active")
            .attr("aria-pressed", "true");
        updateCollection();
    });

    updateCollection();

    // =================================
    // SERVICES — CLICK-THROUGH CAROUSEL
    // =================================

    const $serviceSlides = $(".service-slide");
    const $serviceSlideCurrent = $("#serviceSlideCurrent");
    let currentServiceSlide = 0;

    function showServiceSlide(index) {
        currentServiceSlide =
            (index + $serviceSlides.length) % $serviceSlides.length;

        $serviceSlides
            .removeClass("active")
            .attr("aria-hidden", "true")
            .eq(currentServiceSlide)
            .addClass("active")
            .attr("aria-hidden", "false");

        $serviceSlideCurrent.text(
            String(currentServiceSlide + 1).padStart(2, "0")
        );
    }

    $("#servicePrevious").on("click", function () {
        showServiceSlide(currentServiceSlide - 1);
    });

    $("#serviceNext").on("click", function () {
        showServiceSlide(currentServiceSlide + 1);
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
