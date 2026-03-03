$(window).load(function () {

	//Open street  Map
	var mapcanvas = document.getElementById("map-canvas");
	if (mapcanvas) {
		//Open street  Map
		var coord = [28.5747, 77.3561]; // <--- coordinates here

		var map = L.map('map-canvas', { scrollWheelZoom: false }).setView(coord, 10);

		L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
			maxZoom: 22,
			attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
		}).addTo(map);

		// // custom icon
		var customIcon = L.icon({
			iconUrl: 'img/marker.png',
			// iconSize: [64, 64], // size of the icon
			// iconAnchor: [32, 63] // point of the icon which will correspond to marker's location
		});

		// // marker object, pass custom icon as option, add to map         
		var marker = L.marker(coord, { icon: customIcon }).addTo(map);
	}
});