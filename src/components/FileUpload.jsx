import React, { useState } from 'react';
import * as XLSX from 'xlsx';
import { Upload, FileSpreadsheet, AlertCircle } from 'lucide-react';

const FileUpload = ({ onDataLoaded }) => {
    const [error, setError] = useState('');
    const [fileName, setFileName] = useState('');

    const handleFileUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        e.target.value = '';

        setFileName(file.name);
        setError('');

        const reader = new FileReader();
        reader.onload = (evt) => {
            try {
                const bstr = evt.target.result;
                const workbook = XLSX.read(bstr, { type: 'binary' });
                const wsname = workbook.SheetNames[0];
                const ws = workbook.Sheets[wsname];

                const rows = XLSX.utils.sheet_to_json(ws, { header: 1 });

                if (rows.length === 0) {
                    setError('The file appears to be empty.');
                    return;
                }

                let headerRowIndex = -1;
                let colIndices = { name: -1, dob: -1, mobile: -1 };

                for (let i = 0; i < Math.min(rows.length, 10); i++) {
                    const row = rows[i];
                    if (!row || !Array.isArray(row)) continue;

                    row.forEach((cell, idx) => {
                        const val = String(cell || '').trim().toUpperCase();
                        if (val === 'NAME') colIndices.name = idx;
                        else if (val === 'DOB') colIndices.dob = idx;
                        else if (val === 'MOBILE NO.') colIndices.mobile = idx;
                    });

                    if (
                        colIndices.name !== -1 &&
                        colIndices.dob !== -1 &&
                        colIndices.mobile !== -1
                    ) {
                        headerRowIndex = i;
                        break;
                    }
                }

                if (headerRowIndex === -1) {
                    setError('Invalid Excel format. Required columns: NAME, DOB, MOBILE NO.');
                    return;
                }

                // ✅ FINAL NORMALIZATION (FIXED)
                const normalizedData = rows
                    .slice(headerRowIndex + 1)
                    .filter(row => row[colIndices.name])
                    .map(row => ({
                        name: String(row[colIndices.name]).trim(),

                        dob:
                            row[colIndices.dob] &&
                                String(row[colIndices.dob]).toUpperCase() !== 'N/A'
                                ? row[colIndices.dob]
                                : null,

                        mobile:
                            row[colIndices.mobile] &&
                                String(row[colIndices.mobile]).toUpperCase() !== 'N/A'
                                ? String(row[colIndices.mobile]).trim()
                                : null
                    }));

                if (normalizedData.length === 0) {
                    setError('No student records found in the file.');
                    return;
                }

                onDataLoaded(normalizedData);
            } catch (err) {
                console.error(err);
                setError('Failed to parse the file. Please ensure it is a valid Excel file.');
            }
        };

        reader.readAsBinaryString(file);
    };

    return (
        <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <FileSpreadsheet className="w-5 h-5 text-blue-600" />
                Upload Student Data
            </h2>

            <div className="flex flex-col gap-4">
                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-blue-100 border-dashed rounded-lg cursor-pointer bg-blue-50/50 hover:bg-blue-50 transition-colors">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <Upload className="w-8 h-8 mb-3 text-blue-500" />
                        <p className="mb-2 text-sm text-gray-600">
                            <span className="font-semibold">Click to upload</span> or drag and drop
                        </p>
                        <p className="text-xs text-gray-500">Excel files (.xlsx, .xls)</p>
                    </div>
                    <input
                        type="file"
                        className="hidden"
                        accept=".xlsx, .xls"
                        onChange={handleFileUpload}
                    />
                </label>

                {fileName && (
                    <div className="text-sm text-green-600 flex items-center gap-2 bg-green-50 p-2 rounded">
                        <FileSpreadsheet className="w-4 h-4" />
                        Loaded: {fileName}
                    </div>
                )}

                {error && (
                    <div className="text-sm text-red-600 flex items-center gap-2 bg-red-50 p-2 rounded">
                        <AlertCircle className="w-4 h-4" />
                        {error}
                    </div>
                )}
            </div>
        </div>
    );
};

export default FileUpload;
