
function SubmitButton({ label, disabled }) {
    return (
        <button className="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50 disabled:cursor-not-allowed" 
        disabled={disabled}>
        {label}
        </button>
    );
}
export default SubmitButton;