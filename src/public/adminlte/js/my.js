$(function () {
	console.log("✅ my.js loaded");
	console.log("adminpath =", typeof adminpath !== "undefined" ? adminpath : "not defined");

	const buttonSingle = $("#single");
	console.log("buttonSingle found?", buttonSingle.length > 0);

	if (!buttonSingle.length) {
		console.warn("⚠️ #single button not found on page. Upload not initialized.");
		return;
	}

	new AjaxUpload(buttonSingle, {
		action: adminpath + buttonSingle.data("url") + "?upload=1",
		data: { name: buttonSingle.data("name") },
		name: buttonSingle.data("name"),
		onSubmit: function (file, ext) {
			if (!(ext && /^(jpg|png|jpeg|gif|webp)$/i.test(ext))) {
				alert("Дозволені лише зображення!");
				return false;
			}
			buttonSingle.text("Завантаження...");
		},
		onComplete: function (file, response) {
			buttonSingle.text("Вибрати файл");
			console.log("Server response (raw):", response);

			try {
				// 🧽 Remove JSON formatter HTML wrappers completely
				const clean = response
					.replace(/<pre[^>]*>/gi, "")
					.replace(/<\/pre>/gi, "")
					.replace(/<div[^>]*class=["']?json-formatter-container["']?[^>]*>.*?<\/div>/gi, "")
					.replace(/<div[^>]*>.*?<\/div>/gi, "")
					.replace(/^[\s\n\r]+|[\s\n\r]+$/g, "");

				console.log("🧹 Cleaned response:", clean);

				const res = JSON.parse(clean);

				if (res.success) {
					$(".single").html(`
            <div class="img-preview">
              <img src="/images/base/${res.file}" 
                   alt="" 
                   style="max-width: 200px; border-radius: 8px;">
            </div>
          `);
					$("#image").val(`/images/base/${res.file}`);
					console.log("✅ Image preview updated successfully");
				} else {
					alert("Помилка при завантаженні файлу");
				}
			} catch (err) {
				console.error("Invalid JSON response ❌", err);
			}
		},
	});
});

// 🩵 Form submission validation
$(document).on("submit", "#formValidate", function (e) {
	const imageVal = $("#image").val().trim();

	if (!imageVal) {
		e.preventDefault();
		alert("⚠️ Будь ласка, завантажте зображення перед додаванням поста.");
		$(".file-upload").addClass("border border-danger");
		return false;
	} else {
		$(".file-upload").removeClass("border border-danger");
	}

	console.log("🟢 Image found:", imageVal);
});

