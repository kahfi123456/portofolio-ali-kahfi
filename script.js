"use strict";

/* =========================================
   1. SELECT ELEMENTS
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navbar = document.querySelector(".navbar");
const currentYear = document.getElementById("currentYear");

const navLinks = document.querySelectorAll(".nav-menu a");
const sections = document.querySelectorAll("main section[id]");

const prefersReducedMotion = window.matchMedia(
	"(prefers-reduced-motion: reduce)",
).matches;

const animationDuration = prefersReducedMotion ? 0 : 300;

/* =========================================
   2. HELPER FUNCTIONS
========================================= */

// Mengatur status scroll halaman
function scrollToElement(element) {
	if (!element) return;

	window.scrollTo({
		top: element.getBoundingClientRect().top + window.scrollY,
		behavior: prefersReducedMotion ? "auto" : "smooth",
	});
}

// Mengatur status body ketika modal terbuka
function updateModalBodyState() {
	const projectIsOpen = projectModal && !projectModal.hidden;

	const certificateIsOpen = certificateModal && !certificateModal.hidden;

	const photoIsOpen = photoLightbox && !photoLightbox.hidden;

	const isModalOpen = projectIsOpen || certificateIsOpen || photoIsOpen;

	document.body.classList.toggle("modal-open", isModalOpen);
}

/* =========================================
   3. MOBILE NAVIGATION
========================================= */

function openMenu() {
	if (!menuToggle || !navMenu) return;

	navMenu.classList.add("active");

	menuToggle.setAttribute("aria-expanded", "true");
	menuToggle.setAttribute("aria-label", "Tutup menu navigasi");
	menuToggle.textContent = "✕";
}

function closeMenu() {
	if (!menuToggle || !navMenu) return;

	navMenu.classList.remove("active");

	menuToggle.setAttribute("aria-expanded", "false");
	menuToggle.setAttribute("aria-label", "Buka menu navigasi");
	menuToggle.textContent = "☰";
}

if (menuToggle && navMenu) {
	menuToggle.addEventListener("click", function () {
		const isOpen = navMenu.classList.contains("active");

		if (isOpen) {
			closeMenu();
		} else {
			openMenu();
		}
	});
}

/* =========================================
   4. CLOSE MOBILE MENU
========================================= */

navLinks.forEach(function (link) {
	link.addEventListener("click", closeMenu);
});

document.addEventListener("click", function (event) {
	if (
		navbar &&
		navMenu &&
		navMenu.classList.contains("active") &&
		!navbar.contains(event.target)
	) {
		closeMenu();
	}
});

window.addEventListener("resize", function () {
	if (window.innerWidth > 750) {
		closeMenu();
	}
});

/* =========================================
   5. AUTOMATIC FOOTER YEAR
========================================= */

if (currentYear) {
	currentYear.textContent = new Date().getFullYear();
}

/* =========================================
   6. NAVBAR SCROLL EFFECT
========================================= */

function updateNavbar() {
	if (!navbar) return;

	const isScrolled = window.scrollY > 20;

	navbar.classList.toggle("scrolled", isScrolled);
	navbar.classList.toggle("navbar-scrolled", isScrolled);
}

window.addEventListener("scroll", updateNavbar, {
	passive: true,
});

updateNavbar();

/* =========================================
   7. SCROLL REVEAL ANIMATION
========================================= */

const revealElements = document.querySelectorAll(
	[
		".section-title",
		".section-heading",
		".about-content",
		".skill-card",
		".project-card",
		".education-card",
		".contact-card",
		".contact-form-container",
		".contact-direct",
		".certificate-card",
		".album-card",
		".documentation-item",
	].join(", "),
);

if (prefersReducedMotion || !("IntersectionObserver" in window)) {
	revealElements.forEach(function (element) {
		element.classList.add("show", "active");
	});
} else {
	const revealObserver = new IntersectionObserver(
		function (entries, observer) {
			entries.forEach(function (entry) {
				if (entry.isIntersecting) {
					entry.target.classList.add("show", "active");
					observer.unobserve(entry.target);
				}
			});
		},
		{
			threshold: 0.12,
			rootMargin: "0px 0px -40px 0px",
		},
	);

	revealElements.forEach(function (element, index) {
		element.classList.add("reveal");

		if (
			element.matches(
				".skill-card, .project-card, .education-card, .contact-card, .certificate-card, .album-card, .documentation-item",
			)
		) {
			element.style.transitionDelay = `${(index % 4) * 0.08}s`;
		}

		revealObserver.observe(element);
	});
}

/* =========================================
   8. ACTIVE NAVIGATION
========================================= */

if ("IntersectionObserver" in window) {
	const sectionObserver = new IntersectionObserver(
		function (entries) {
			entries.forEach(function (entry) {
				if (!entry.isIntersecting) return;

				const currentId = entry.target.id;

				navLinks.forEach(function (link) {
					const targetId = link.getAttribute("href");

					const isActive = targetId === "#" + currentId;

					link.classList.toggle("active", isActive);

					if (isActive) {
						link.setAttribute("aria-current", "location");
					} else {
						link.removeAttribute("aria-current");
					}
				});
			});
		},
		{
			rootMargin: "-35% 0px -55% 0px",
		},
	);

	sections.forEach(function (section) {
		sectionObserver.observe(section);
	});
}

/* =========================================
   9. BACK TO TOP BUTTON
========================================= */

// Mencegah tombol dibuat dua kali
let backToTop = document.querySelector(".back-to-top");

if (!backToTop) {
	backToTop = document.createElement("button");

	backToTop.type = "button";
	backToTop.className = "back-to-top";
	backToTop.textContent = "↑";

	backToTop.setAttribute("aria-label", "Kembali ke atas");

	document.body.appendChild(backToTop);
}

function updateBackToTop() {
	backToTop.classList.toggle("visible", window.scrollY > 400);
}

window.addEventListener("scroll", updateBackToTop, {
	passive: true,
});

updateBackToTop();

backToTop.addEventListener("click", function () {
	window.scrollTo({
		top: 0,
		behavior: prefersReducedMotion ? "auto" : "smooth",
	});
});

/* =========================================
   10. PROJECT IMAGE FALLBACK
========================================= */

const projectImages = document.querySelectorAll(".project-image img");

projectImages.forEach(function (image) {
	image.addEventListener("error", function () {
		image.style.display = "none";

		const parent = image.parentElement;

		if (parent) {
			parent.classList.add("image-not-found");
		}
	});
});

/* =========================================
   11. PROJECT MODAL
========================================= */

const projectCards = document.querySelectorAll(".project-card");

const projectModal = document.getElementById("projectModal");

const projectModalImage = document.getElementById("projectModalImage");

const projectModalTitle = document.getElementById("projectModalTitle");

const projectModalDescription = document.getElementById(
	"projectModalDescription",
);

const projectModalTags = document.getElementById("projectModalTags");

const projectModalClose = document.getElementById("projectModalClose");

let previouslyFocusedProjectElement = null;
let projectCloseTimer = null;

function openProjectModal(card) {
	if (
		!projectModal ||
		!projectModalImage ||
		!projectModalTitle ||
		!projectModalDescription ||
		!projectModalTags
	) {
		console.warn("Elemen project modal belum ditemukan.");
		return;
	}

	const image = card.querySelector(".project-image img");

	const title = card.querySelector(".project-info h3");

	const description = card.querySelector(".project-info p");

	const tags = card.querySelectorAll(".project-tags span");

	if (!image || !title || !description) return;

	clearTimeout(projectCloseTimer);

	previouslyFocusedProjectElement = card;

	projectModalImage.src = image.currentSrc || image.src;

	projectModalImage.alt = image.alt || title.textContent.trim();

	projectModalTitle.textContent = title.textContent.trim();

	projectModalDescription.textContent = description.textContent.trim();

	projectModalTags.replaceChildren();

	tags.forEach(function (tag) {
		const technology = document.createElement("span");

		technology.textContent = tag.textContent.trim();

		projectModalTags.appendChild(technology);
	});

	projectModal.hidden = false;

	projectModal.setAttribute("aria-hidden", "false");

	updateModalBodyState();

	requestAnimationFrame(function () {
		projectModal.classList.add("active");
	});

	if (projectModalClose) {
		projectModalClose.focus();
	}
}

function closeProjectModal() {
	if (!projectModal || projectModal.hidden) return;

	projectModal.classList.remove("active");

	projectModal.setAttribute("aria-hidden", "true");

	clearTimeout(projectCloseTimer);

	projectCloseTimer = setTimeout(function () {
		projectModal.hidden = true;

		if (projectModalImage) {
			projectModalImage.removeAttribute("src");
		}

		updateModalBodyState();
	}, animationDuration);

	if (previouslyFocusedProjectElement) {
		previouslyFocusedProjectElement.focus();
	}
}

projectCards.forEach(function (card, index) {
	card.setAttribute("tabindex", "0");
	card.setAttribute("role", "button");

	const title = card.querySelector(".project-info h3");

	const projectName = title
		? title.textContent.trim()
		: "Proyek " + (index + 1);

	card.setAttribute("aria-label", "Lihat detail " + projectName);

	card.addEventListener("click", function () {
		openProjectModal(card);
	});

	card.addEventListener("keydown", function (event) {
		if (event.target !== card) return;

		if (event.key === "Enter" || event.key === " ") {
			event.preventDefault();
			openProjectModal(card);
		}
	});
});

if (projectModalClose) {
	projectModalClose.addEventListener("click", closeProjectModal);
}

if (projectModal) {
	projectModal.addEventListener("click", function (event) {
		if (event.target === projectModal) {
			closeProjectModal();
		}
	});
}

/* =========================================
   12. CERTIFICATE PREVIEW MODAL
========================================= */

const certificateModal = document.getElementById("certificateModal");

const certificateModalImage = document.getElementById("certificatePreview");

const certificateModalTitle = document.getElementById("certificateModalTitle");

const certificateClose = document.getElementById("certificateClose");

const certificateCards = document.querySelectorAll(".certificate-card");

let previouslyFocusedCertificateElement = null;
let certificateCloseTimer = null;

function openCertificate(card) {
	if (!certificateModal || !certificateModalImage || !certificateModalTitle) {
		console.warn("Elemen modal sertifikat belum ditemukan.");
		return;
	}

	const image = card.querySelector("img");

	if (!image || !image.src) return;

	clearTimeout(certificateCloseTimer);

	previouslyFocusedCertificateElement = card;

	const title = card.dataset.title || image.alt || "Sertifikat";

	certificateModalImage.src = image.currentSrc || image.src;

	certificateModalImage.alt = title;

	certificateModalTitle.textContent = title;

	certificateModal.hidden = false;

	certificateModal.setAttribute("aria-hidden", "false");

	updateModalBodyState();

	requestAnimationFrame(function () {
		certificateModal.classList.add("active");
	});

	if (certificateClose) {
		certificateClose.focus();
	}
}

function closeCertificate() {
	if (!certificateModal || certificateModal.hidden) return;

	certificateModal.classList.remove("active");

	certificateModal.setAttribute("aria-hidden", "true");

	clearTimeout(certificateCloseTimer);

	certificateCloseTimer = setTimeout(function () {
		certificateModal.hidden = true;

		if (certificateModalImage) {
			certificateModalImage.removeAttribute("src");
		}

		updateModalBodyState();
	}, animationDuration);

	if (previouslyFocusedCertificateElement) {
		previouslyFocusedCertificateElement.focus();
	}
}

certificateCards.forEach(function (card) {
	card.setAttribute("tabindex", "0");
	card.setAttribute("role", "button");

	card.addEventListener("click", function () {
		openCertificate(card);
	});

	card.addEventListener("keydown", function (event) {
		if (event.target !== card) return;

		if (event.key === "Enter" || event.key === " ") {
			event.preventDefault();
			openCertificate(card);
		}
	});
});

if (certificateClose) {
	certificateClose.addEventListener("click", closeCertificate);
}

if (certificateModal) {
	certificateModal.addEventListener("click", function (event) {
		if (event.target === certificateModal) {
			closeCertificate();
		}
	});
}

/* =========================================
   13. CERTIFICATE IMAGE PROTECTION
========================================= */

// Menghambat klik kanan dan drag gambar sertifikat.
// Tidak dapat mencegah screenshot atau penyimpanan
// melalui cara lain.

const certificateImages = document.querySelectorAll(
	".certificate-card img, #certificatePreview",
);

certificateImages.forEach(function (image) {
	image.setAttribute("draggable", "false");

	image.addEventListener("contextmenu", function (event) {
		event.preventDefault();
	});

	image.addEventListener("dragstart", function (event) {
		event.preventDefault();
	});
});

/* =========================================
   14. DOCUMENTATION ALBUM
========================================= */

// Struktur HTML yang digunakan:
//
// .documentation-grid
// .album-card[data-album="ar"]
// .album-view[data-album="ar"]
// .album-back-button
//
// Nilai data-album pada kartu dan detail
// harus sama, misalnya ar, ut, dan wisuda.

const documentationGrid = document.querySelector(".documentation-grid");

const albumCards = document.querySelectorAll(".album-card[data-album]");

const albumViews = document.querySelectorAll(".album-view[data-album]");

const albumBackButtons = document.querySelectorAll(".album-back-button");

let activeAlbum = null;
let previouslyFocusedAlbumElement = null;

// Membuka album
function openAlbum(albumName, card) {
	const targetAlbum = Array.from(albumViews).find(function (view) {
		return view.dataset.album === albumName;
	});

	if (!targetAlbum) {
		console.warn("Album tidak ditemukan:", albumName);
		return;
	}

	previouslyFocusedAlbumElement = card || document.activeElement;

	activeAlbum = albumName;

	// Sembunyikan daftar album
	if (documentationGrid) {
		documentationGrid.hidden = true;
	}

	// Sembunyikan seluruh tampilan album
	albumViews.forEach(function (view) {
		view.classList.remove("active");
		view.hidden = true;
	});

	// Tampilkan album yang dipilih
	targetAlbum.hidden = false;

	requestAnimationFrame(function () {
		targetAlbum.classList.add("active");
	});

	const documentationSection = document.querySelector(".documentation");

	scrollToElement(documentationSection);
}

// Kembali ke daftar album
function closeAlbum() {
	if (!activeAlbum) return;

	albumViews.forEach(function (view) {
		view.classList.remove("active");
		view.hidden = true;
	});

	if (documentationGrid) {
		documentationGrid.hidden = false;
	}

	activeAlbum = null;

	if (
		previouslyFocusedAlbumElement &&
		typeof previouslyFocusedAlbumElement.focus === "function"
	) {
		previouslyFocusedAlbumElement.focus();
	}

	const documentationSection = document.querySelector(".documentation");

	scrollToElement(documentationSection);
}

// Klik kartu album
albumCards.forEach(function (card) {
	card.setAttribute("tabindex", "0");
	card.setAttribute("role", "button");

	const albumName = card.dataset.album;

	card.addEventListener("click", function () {
		openAlbum(albumName, card);
	});

	card.addEventListener("keydown", function (event) {
		if (event.target !== card) return;

		if (event.key === "Enter" || event.key === " ") {
			event.preventDefault();
			openAlbum(albumName, card);
		}
	});
});

// Tombol kembali ke daftar album
albumBackButtons.forEach(function (button) {
	button.addEventListener("click", closeAlbum);
});

/* =========================================
   15. PHOTO LIGHTBOX
========================================= */

let photoLightbox = document.querySelector(".photo-lightbox");

let photoLightboxImage = photoLightbox
	? photoLightbox.querySelector("img")
	: null;

let photoLightboxClose = photoLightbox
	? photoLightbox.querySelector(".photo-lightbox-close")
	: null;

let previouslyFocusedPhotoElement = null;
let photoCloseTimer = null;

// Membuat lightbox jika HTML belum menyediakannya
if (!photoLightbox) {
	photoLightbox = document.createElement("div");

	photoLightbox.className = "photo-lightbox";

	photoLightbox.setAttribute("aria-hidden", "true");

	photoLightbox.innerHTML = `
        <div class="photo-lightbox-content">
            <button
                type="button"
                class="photo-lightbox-close"
                aria-label="Tutup gambar"
            >
                &times;
            </button>

            <img src="" alt="Dokumentasi">
        </div>
    `;

	document.body.appendChild(photoLightbox);

	photoLightboxImage = photoLightbox.querySelector("img");

	photoLightboxClose = photoLightbox.querySelector(".photo-lightbox-close");
}

// Membuka foto
function openPhotoLightbox(image) {
	if (!photoLightbox || !photoLightboxImage || !image) {
		return;
	}

	clearTimeout(photoCloseTimer);

	previouslyFocusedPhotoElement = image;

	photoLightboxImage.src = image.currentSrc || image.src;

	photoLightboxImage.alt = image.alt || "Dokumentasi";

	photoLightbox.hidden = false;

	photoLightbox.setAttribute("aria-hidden", "false");

	requestAnimationFrame(function () {
		photoLightbox.classList.add("active");
	});

	updateModalBodyState();

	if (photoLightboxClose) {
		photoLightboxClose.focus();
	}
}

// Menutup foto
function closePhotoLightbox() {
	if (!photoLightbox || photoLightbox.hidden) return;

	photoLightbox.classList.remove("active");

	photoLightbox.setAttribute("aria-hidden", "true");

	clearTimeout(photoCloseTimer);

	photoCloseTimer = setTimeout(function () {
		photoLightbox.hidden = true;

		if (photoLightboxImage) {
			photoLightboxImage.removeAttribute("src");
		}

		updateModalBodyState();
	}, animationDuration);

	if (
		previouslyFocusedPhotoElement &&
		typeof previouslyFocusedPhotoElement.focus === "function"
	) {
		previouslyFocusedPhotoElement.focus();
	}
}

// Mendaftarkan gambar dokumentasi
function registerDocumentationImages() {
	const documentationImages = document.querySelectorAll(
		".album-photo img, .documentation-item img",
	);

	documentationImages.forEach(function (image) {
		if (image.dataset.lightboxReady === "true") {
			return;
		}

		image.dataset.lightboxReady = "true";

		image.setAttribute("tabindex", "0");
		image.setAttribute("role", "button");
		image.setAttribute("draggable", "false");

		image.addEventListener("click", function (event) {
			event.stopPropagation();
			openPhotoLightbox(image);
		});

		image.addEventListener("keydown", function (event) {
			if (event.key === "Enter" || event.key === " ") {
				event.preventDefault();
				openPhotoLightbox(image);
			}
		});

		image.addEventListener("error", function () {
			console.warn("Gambar dokumentasi gagal dimuat:", image.src);
		});
	});
}

registerDocumentationImages();

if (photoLightboxClose) {
	photoLightboxClose.addEventListener("click", closePhotoLightbox);
}

if (photoLightbox) {
	photoLightbox.addEventListener("click", function (event) {
		if (event.target === photoLightbox) {
			closePhotoLightbox();
		}
	});
}

/* =========================================
   16. GLOBAL ESCAPE KEY
========================================= */

document.addEventListener("keydown", function (event) {
	if (event.key !== "Escape") return;

	// Tutup menu navigasi
	closeMenu();

	// Tutup lightbox foto
	if (photoLightbox && !photoLightbox.hidden) {
		closePhotoLightbox();
		return;
	}

	// Tutup modal proyek
	if (projectModal && !projectModal.hidden) {
		closeProjectModal();
		return;
	}

	// Tutup modal sertifikat
	if (certificateModal && !certificateModal.hidden) {
		closeCertificate();
		return;
	}

	// Kembali dari detail album
	if (activeAlbum) {
		closeAlbum();
	}
});

/* =========================================
   17. CONTACT FORM - FORMSPREE
========================================= */

const contactForm = document.getElementById("contactForm");

const contactStatus = document.getElementById("contactStatus");

const contactSubmit = document.getElementById("contactSubmit");

// Menampilkan status pesan
function showContactStatus(message, type) {
	if (!contactStatus) return;

	contactStatus.textContent = message;

	contactStatus.classList.remove("success", "error");

	if (type) {
		contactStatus.classList.add(type);
	}
}

if (contactForm) {
	contactForm.addEventListener("submit", async function (event) {
		event.preventDefault();

		const name = document.getElementById("contactName")?.value.trim() || "";

		const email = document.getElementById("contactEmail")?.value.trim() || "";

		const subject =
			document.getElementById("contactSubject")?.value.trim() || "";

		const message =
			document.getElementById("contactMessage")?.value.trim() || "";

		// Validasi kolom
		if (!name || !email || !subject || !message) {
			showContactStatus("Mohon lengkapi semua kolom terlebih dahulu.", "error");

			return;
		}

		// Validasi email
		const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

		if (!emailPattern.test(email)) {
			showContactStatus("Mohon masukkan alamat email yang valid.", "error");

			return;
		}

		// Pastikan tombol submit ditemukan
		const originalButtonText = contactSubmit ? contactSubmit.innerHTML : "";

		try {
			if (contactSubmit) {
				contactSubmit.disabled = true;
				contactSubmit.innerHTML = "Mengirim...";
			}

			showContactStatus("Pesan sedang dikirim...", "");

			const response = await fetch("https://formspree.io/f/xyejyalb", {
				method: "POST",
				body: new FormData(contactForm),
				headers: {
					Accept: "application/json",
				},
			});

			// Membaca respons dengan aman
			const responseText = await response.text();

			let result = {};

			try {
				result = responseText ? JSON.parse(responseText) : {};
			} catch (parseError) {
				console.warn("Respons Formspree bukan JSON.");
			}

			if (response.ok) {
				showContactStatus(
					"Pesan berhasil dikirim! Terima kasih telah menghubungi saya.",
					"success",
				);

				contactForm.reset();
			} else {
				const errorMessage =
					result.errors
						?.map(function (error) {
							return error.message;
						})
						.join(", ") || "Terjadi kesalahan saat mengirim pesan.";

				showContactStatus("Pesan gagal dikirim. " + errorMessage, "error");
			}
		} catch (error) {
			console.error("Formspree error:", error);

			showContactStatus(
				"Tidak dapat mengirim pesan. Periksa koneksi internet dan coba kembali.",
				"error",
			);
		} finally {
			if (contactSubmit) {
				contactSubmit.disabled = false;
				contactSubmit.innerHTML = originalButtonText;
			}
		}
	});
}

/* =========================================
   18. INITIALIZATION
========================================= */

console.log(
	"%cWelcome to Ali Kahfi's Portfolio!",
	"color: #2563eb; font-size: 18px; font-weight: bold;",
);

console.log(
	"%cBuilt with HTML, CSS, and JavaScript.",
	"color: #64748b; font-size: 12px;",
);
