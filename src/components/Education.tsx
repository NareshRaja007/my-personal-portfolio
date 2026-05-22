import { GraduationCap, Calendar, Award } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">
            Education
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Academic foundation that drives my engineering mindset
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-5 sm:p-8 shadow-md hover:shadow-lg transition-shadow duration-300">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
              <div className="flex items-start">
                <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mr-5 flex-shrink-0">
                  <GraduationCap className="w-7 h-7 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-1">
                    Bachelor of Engineering
                  </h3>
                  <p className="text-blue-600 dark:text-blue-400 font-semibold text-lg mb-1">
                    Electrical and Electronics Engineering
                  </p>
                  <p className="text-gray-600 dark:text-gray-400 font-medium">
                    P. B. College of Engineering
                  </p>
                </div>
              </div>

              <div className="flex flex-col md:items-end mt-4 md:mt-0 gap-2">
                <div className="flex items-center text-gray-600 dark:text-gray-400">
                  <Calendar className="w-4 h-4 mr-2" />
                  <span className="text-sm">Aug 2018 – Jun 2022</span>
                </div>
                <div className="flex items-center text-green-600 dark:text-green-400">
                  <Award className="w-4 h-4 mr-2" />
                  <span className="text-sm font-semibold">CGPA: 8.2 / 10</span>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 dark:border-gray-700 pt-5">
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                Strong foundation in engineering principles, problem-solving, and analytical thinking.
                Transitioned into software development, leveraging core engineering discipline to build
                scalable, reliable backend systems and AI-powered applications.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
