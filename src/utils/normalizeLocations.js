export function normalizeLocations(locations, parcels) {
	if (!locations || !parcels) return [];

	const locArr = locations.trim().split(/\s+/);
	const parcelArr = parcels.trim().split(/\s+/);

	if (locArr.length !== parcelArr.length) {
		console.warn("Location / Parcel mismatch");
		return [];
	}

	const combined = locArr.map((loc, i) => ({
		location: loc,
		parcel: parcelArr[i],
	}));

	combined.sort((a, b) =>
		a.location.localeCompare(b.location, "en", { numeric: true })
	);

	return combined;
}
