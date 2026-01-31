document.addEventListener('DOMContentLoaded', function () {
	var btn = document.getElementById('revealBtn');
	var msg = document.getElementById('message');

	if (!btn || !msg) return;

	btn.addEventListener('click', function () {
		msg.textContent = 'JavaScript is running!';
		btn.textContent = 'Done!';
		btn.disabled = true;
	});
});
