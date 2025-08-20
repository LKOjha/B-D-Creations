

function discount() {
    return (
        <section className="bg-[#e7f4fc] rounded-lg py-12 px-6 md:px-16 my-10">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">

                {/* LEFT CONTENT */}
                <div className="md:w-1/2 space-y-4">
                    <h2 className="text-4xl font-bold text-[#101928]">
                        Get <span className="text-yellow-500">25% Discount</span><br />
                        on your first purchase
                    </h2>
                    <p className="text-gray-600 leading-relaxed">
                        Subscribe now and enjoy exclusive deals, updates, and early access to new arrivals. Be the first to know!
                    </p>
                </div>

                {/* RIGHT FORM */}
                <form className="md:w-1/2 bg-white p-6 rounded-lg shadow-md w-full space-y-4">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                        <input
                            type="text"
                            id="name"
                            placeholder="Your name"
                            className="mt-1 w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
                        />
                    </div>

                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                        <input
                            type="email"
                            id="email"
                            placeholder="you@email.com"
                            className="mt-1 w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
                        />
                    </div>

                    <div className="flex items-center">
                        <input type="checkbox" id="newsletter" className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" />
                        <label htmlFor="newsletter" className="ml-2 block text-sm text-gray-600">
                            Subscribe to the newsletter
                        </label>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-gray-800 text-white py-2 rounded-md hover:bg-gray-700 transition"
                    >
                        Submit
                    </button>
                </form>
            </div>
        </section>
    );
}

export default discount;