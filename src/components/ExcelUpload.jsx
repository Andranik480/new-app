import * as XLSX from "xlsx";
import { normalizeLocations } from "../utils/normalizeLocations";

function ExcelUpload({ onData }) {
	const handleFile = (e) => {
		const file = e.target.files[0];
		if (!file) return;

		const reader = new FileReader();

		reader.onload = (evt) => {
			const data = new Uint8Array(evt.target.result);
			const workbook = XLSX.read(data, { type: "array" });

			const sheet = workbook.Sheets[workbook.SheetNames[0]];

			// Կարդում ենք sheet-ը որպես raw array
			const rows = XLSX.utils.sheet_to_json(sheet, {
				header: 1,
				defval: "",
			});

			// Գտնում ենք header row-ը
			const headerRowIndex = rows.findIndex((row) =>
				row.includes("Location Names")
			);

			if (headerRowIndex === -1) {
				alert("❌ Header row not found (Location Names)");
				return;
			}

			const headers = rows[headerRowIndex];
			const dataRows = rows.slice(headerRowIndex + 1);

			const json = dataRows.map((row) => {
				const obj = {};
				headers.forEach((key, i) => {
					obj[key] = row[i];
				});
				return obj;
			});

			const fixedData = json.map((row) => ({
				...row,
				_normalized: normalizeLocations(
					row["Location Names"],
					row["Parcel Ids"]
				),
			}));

			onData(fixedData);
		};

		reader.readAsArrayBuffer(file);
	};

	return (
		<div style={{ marginBottom: "20px" }}>
			<input type="file" accept=".xlsx,.xls" onChange={handleFile} />
		</div>
	);
}

export default ExcelUpload;
