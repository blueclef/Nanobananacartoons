import React, { useState, useCallback } from 'react';

interface ImageEditorProps {
    onEditSubmit: (prompt: string, file?: File) => void;
    isEditing: boolean;
}

const ImageEditor: React.FC<ImageEditorProps> = ({ onEditSubmit, isEditing }) => {
    const [prompt, setPrompt] = useState('');
    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const selectedFile = e.target.files[0];
            setFile(selectedFile);
            setPreview(URL.createObjectURL(selectedFile));
        } else {
            setFile(null);
            setPreview(null);
        }
    };
    
    const handleSubmit = useCallback((e: React.FormEvent) => {
        e.preventDefault();
        onEditSubmit(prompt, file ?? undefined);
    }, [prompt, file, onEditSubmit]);
    
    const handleClearFile = () => {
        setFile(null);
        setPreview(null);
        // Also clear the file input value
        const fileInput = document.getElementById('composite-file-input') as HTMLInputElement;
        if (fileInput) {
            fileInput.value = '';
        }
    };

    return (
        <div className="w-full max-w-2xl mt-6 p-4 border-t-2 border-yellow-200">
            <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-xl font-bold text-center text-yellow-900">🍌 Nano-Edit Station 🍌</h3>
                <div>
                    <label htmlFor="edit-prompt" className="block text-sm font-medium text-gray-700 mb-1">
                        Editing Instructions
                    </label>
                    <textarea
                        id="edit-prompt"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="e.g., Change the background to a volcano. Add a speech bubble saying 'Oops!'..."
                        className="w-full h-24 p-2 bg-white text-gray-800 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition disabled:bg-gray-100 disabled:text-gray-500"
                        disabled={isEditing}
                    />
                </div>
                <div className="flex flex-col sm:flex-row items-center gap-4">
                    <div className="flex-grow w-full">
                        <label htmlFor="composite-file-input" className="block text-sm font-medium text-gray-700 mb-1">
                            Add another image (optional)
                        </label>
                        <input
                            id="composite-file-input"
                            type="file"
                            accept="image/*"
                            onChange={handleFileChange}
                            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-yellow-100 file:text-yellow-800 hover:file:bg-yellow-200 disabled:opacity-50"
                            disabled={isEditing}
                        />
                    </div>
                     {preview && (
                        <div className="flex-shrink-0 relative">
                            <img src={preview} alt="Preview" className="h-16 w-16 object-cover rounded-md shadow-md" />
                            <button
                                type="button"
                                onClick={handleClearFile}
                                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full h-6 w-6 flex items-center justify-center text-xs font-bold focus:outline-none focus:ring-2 focus:ring-red-600"
                                aria-label="Remove image"
                                disabled={isEditing}
                            >
                                X
                            </button>
                        </div>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={isEditing || !prompt.trim()}
                    className="w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-green-600 hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-all duration-300 ease-in-out transform hover:scale-105 disabled:scale-100"
                >
                    {isEditing ? (
                         <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Applying...
                        </>
                    ) : (
                        'Apply Edit'
                    )}
                </button>
            </form>
        </div>
    );
};

export default ImageEditor;