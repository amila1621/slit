interface YourStoryMattersSectionProps {
  language?: any;
}

export function YourStoryMattersSection({ language }: YourStoryMattersSectionProps) {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Every Finnish Business Has a{' '}
            <span className="text-blue-600">Story Worth Sharing</span>
          </h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-xl text-gray-700 mb-8 leading-relaxed">
              Too many great businesses remain invisible online because generic websites 
              don't capture what makes them special
            </p>
            <p className="text-lg text-gray-600 mb-12">
              We uncover your authentic story and build the digital foundation to share it 
              with the customers who need to hear it
            </p>
          </div>
        </div>

        {/* Before/After Comparison Visual */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Before - Generic */}
          <div className="text-center">
            <div className="bg-gray-100 p-8 rounded-lg mb-6 relative">
              <div className="absolute top-4 right-4">
                <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  BEFORE
                </span>
              </div>
              <div className="space-y-4">
                <div className="h-4 bg-gray-300 rounded w-3/4 mx-auto"></div>
                <div className="h-3 bg-gray-300 rounded w-full"></div>
                <div className="h-3 bg-gray-300 rounded w-5/6 mx-auto"></div>
                <div className="grid grid-cols-3 gap-4 mt-6">
                  <div className="h-16 bg-gray-300 rounded"></div>
                  <div className="h-16 bg-gray-300 rounded"></div>
                  <div className="h-16 bg-gray-300 rounded"></div>
                </div>
              </div>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Generic Website</h3>
            <p className="text-gray-600">
              Template-based design that looks like everyone else. 
              No personality, no story, no connection.
            </p>
          </div>

          {/* After - Story-Driven */}
          <div className="text-center">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 p-8 rounded-lg mb-6 relative">
              <div className="absolute top-4 right-4">
                <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  AFTER
                </span>
              </div>
              <div className="space-y-4">
                <div className="h-4 bg-blue-400 rounded w-4/5 mx-auto"></div>
                <div className="h-3 bg-blue-300 rounded w-full"></div>
                <div className="h-3 bg-blue-300 rounded w-3/4 mx-auto"></div>
                <div className="flex items-center justify-center mt-6 space-x-2">
                  <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-2xl">👤</span>
                  </div>
                  <div className="flex-1 h-12 bg-blue-200 rounded flex items-center px-4">
                    <span className="text-blue-800 font-medium">Your authentic story</span>
                  </div>
                </div>
              </div>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Story-Driven Design</h3>
            <p className="text-gray-600">
              Authentic narrative that captures what makes your business unique. 
              Real connection with your ideal customers.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}