export default function DataDeletion() {
    return (
        <div className="min-h-screen bg-[#F0F2F5] text-[#1C1E21] font-sans selection:bg-[#E7F3FF]">

            <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6">
                <div className="bg-white shadow-sm ring-1 ring-gray-200 sm:rounded-lg p-6 sm:p-10">
                    <h1 className="text-2xl sm:text-3xl font-bold text-[#1C1E21] mb-6">Data Deletion Instructions</h1>

                    <div className="space-y-4 text-[15px] leading-[1.6] text-[#1C1E21]">
                        <p>At <strong className="font-semibold text-black">Orqestra</strong>, we respect your right to control your data.</p>
                        <p>If you would like to delete your data associated with our platform or connected services (such as Instagram), follow the steps below:</p>

                        <h2 className="text-[20px] font-semibold text-black mt-8 mb-3">Option 1: From Your Orqestra Account</h2>
                        <ol className="list-decimal pl-6 space-y-2">
                            <li>Log in to your account</li>
                            <li>Go to <strong className="font-semibold text-black">Settings → Integrations</strong></li>
                            <li>Disconnect your Instagram or other linked accounts</li>
                            <li>Navigate to <strong className="font-semibold text-black">Account Settings → Delete Account</strong></li>
                        </ol>

                        <h2 className="text-[20px] font-semibold text-black mt-8 mb-3">Option 2: Email Request</h2>
                        <p>Send a request to:<br />📧 <a href="mailto:main.orqestra@gmail.com" className="text-[#1877F2] hover:underline">main.orqestra@gmail.com</a></p>
                        <p><strong className="font-semibold text-black">Subject:</strong> Data Deletion Request</p>
                        <p>Include:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Your registered email ID</li>
                            <li>Any relevant account details</li>
                        </ul>

                        <h2 className="text-[20px] font-semibold text-black mt-8 mb-3">What Happens Next</h2>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>We verify your identity</li>
                            <li>Your data is deleted within <strong className="font-semibold text-black">7–30 days</strong></li>
                            <li>Some data may be retained if legally required</li>
                        </ul>

                        <h2 className="text-[20px] font-semibold text-black mt-8 mb-3">Contact</h2>
                        <p>📧 <a href="mailto:main.orqestra@gmail.com" className="text-[#1877F2] hover:underline">main.orqestra@gmail.com</a></p>
                    </div>
                </div>
            </div>
        </div>
    );
}
