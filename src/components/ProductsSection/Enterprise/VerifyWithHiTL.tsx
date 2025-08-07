import { Check } from 'lucide-react';

const VerifyWithHiTL = () => {
  return (
    <section className="bg-black text-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Verify with Human-in-the-Loop
              <br />
              <span className="text-gray-400">(HiTL)</span>
            </h2>
            
            <div className="flex items-start gap-4">
              <Check className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" />
              <p className="text-gray-300 text-lg leading-relaxed">
                Ensure quality control of auto-evaluation with industry-leading, efficient HiTL evaluation for the highest complexity test cases.
              </p>
            </div>
          </div>

          {/* Right Dashboard Interface */}
          <div className="relative">
            {/* Browser Window Frame */}
            <div className="bg-gray-800 rounded-t-xl p-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
            </div>

            {/* Dashboard Content */}
            <div className="bg-gray-900 rounded-b-xl p-6">
              <div className="grid grid-cols-3 gap-6 h-96">
                {/* Left Panel - Original Document */}
                <div className="bg-gray-800 rounded-lg p-4 space-y-3">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                    <div>
                      <h4 className="text-sm font-medium text-white">Read original document</h4>
                      <p className="text-xs text-gray-400">Read the original Japanese text and the translated English text carefully</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h5 className="text-xs text-gray-400 mb-2">TEXT IDENTIFIED AS JAPANESE</h5>
                      <div className="bg-gray-700 rounded p-3 text-sm">
                        <div className="space-y-2 text-white">
                          <div className="font-bold">財務諸表</div>
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div>項目</div>
                            <div>金額 (JPY)</div>
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div>総資産</div>
                            <div>10,000,000</div>
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div>総負債</div>
                            <div>6,000,000</div>
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div>純資産</div>
                            <div>7,000,000</div>
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div>収益</div>
                            <div>5,000,000</div>
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div>費用</div>
                            <div>3,000,000</div>
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div>利益</div>
                            <div>2,000,000</div>
                          </div>
                        </div>
                        
                        <div className="mt-4 text-xs text-gray-300">
                          <div className="font-bold mb-2">アドバイス</div>
                          <div className="space-y-1">
                            <p>• 収入と利益が安定していますが、費用が高くなっています。効率を改善することをお勧めします。</p>
                            <p>• 純資産が7,000,000円に達しているため、投資機会を検討する時期かもしれません。</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Middle Panel - Translation */}
                <div className="bg-gray-800 rounded-lg p-4 space-y-3">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                    <div>
                      <h4 className="text-sm font-medium text-white">Evaluate translation</h4>
                      <p className="text-xs text-gray-400">Evaluate translation based on its accuracy, grammar, and readability</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h5 className="text-xs text-gray-400 mb-2">TRANSLATED TO ENGLISH</h5>
                      <div className="bg-gray-700 rounded p-3 text-sm">
                        <div className="space-y-2 text-white">
                          <div className="font-bold">Financial Statement</div>
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div>Item</div>
                            <div>Amount (JPY)</div>
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div>Total Assets</div>
                            <div>10,000,000</div>
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div>Total Liabilities</div>
                            <div>6,000,000</div>
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div>Net Worth</div>
                            <div>7,000,000</div>
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div>Income</div>
                            <div>5,000,000</div>
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div>Expenses</div>
                            <div>3,000,000</div>
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div>Profit</div>
                            <div>2,000,000</div>
                          </div>
                        </div>
                        
                        <div className="mt-4 text-xs text-gray-300">
                          <div className="font-bold mb-2">Advice</div>
                          <div className="space-y-1">
                            <p>• Your income and profit are stable, but expenses are high. Please consider strategies to improve efficiency to maximize profit.</p>
                            <p>• Your net worth of 7,000,000 JPY is healthy, but you have total liabilities of 3,000,000 JPY. Consider strategies to reduce debt and mitigate risks.</p>
                            <p>• Consider increasing your assets through investments or savings. It's important for planning a stable financial future.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Panel - Evaluation Questions */}
                <div className="bg-gray-800 rounded-lg p-4 space-y-4">
                  <div className="space-y-4">
                    {/* Question 1 */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-gray-600 rounded-full flex items-center justify-center text-xs font-bold">1</div>
                        <p className="text-xs text-white">Was the source document language identified correctly?</p>
                      </div>
                      <div className="ml-8 space-y-1">
                        <label className="flex items-center gap-2 text-xs">
                          <input type="radio" name="q1" className="text-blue-500" defaultChecked />
                          <span className="text-white">Yes</span>
                        </label>
                        <label className="flex items-center gap-2 text-xs">
                          <input type="radio" name="q1" className="text-blue-500" />
                          <span className="text-gray-400">No</span>
                        </label>
                        <label className="flex items-center gap-2 text-xs">
                          <input type="radio" name="q1" className="text-blue-500" />
                          <span className="text-gray-400">Unable to Respond</span>
                        </label>
                      </div>
                    </div>

                    {/* Question 2 */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-gray-600 rounded-full flex items-center justify-center text-xs font-bold">2</div>
                        <p className="text-xs text-white">Does the English translation accurately reflect the content and tone of the original Japanese text?</p>
                      </div>
                      <div className="ml-8 space-y-1">
                        <label className="flex items-center gap-2 text-xs">
                          <input type="radio" name="q2" className="text-blue-500" defaultChecked />
                          <span className="text-white">Yes</span>
                        </label>
                        <label className="flex items-center gap-2 text-xs">
                          <input type="radio" name="q2" className="text-blue-500" />
                          <span className="text-gray-400">No</span>
                        </label>
                        <label className="flex items-center gap-2 text-xs">
                          <input type="radio" name="q2" className="text-blue-500" />
                          <span className="text-gray-400">Not Applicable</span>
                        </label>
                        <label className="flex items-center gap-2 text-xs">
                          <input type="radio" name="q2" className="text-blue-500" />
                          <span className="text-gray-400">Unable to Respond</span>
                        </label>
                      </div>
                    </div>

                    {/* Question 3 */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-gray-600 rounded-full flex items-center justify-center text-xs font-bold">3</div>
                        <p className="text-xs text-white">Does the English translation correctly convey the main points and nuances of the conversation between the Financial Advisor and the Client?</p>
                      </div>
                      <div className="ml-8 space-y-1">
                        <label className="flex items-center gap-2 text-xs">
                          <input type="radio" name="q3" className="text-blue-500" defaultChecked />
                          <span className="text-white">Yes</span>
                        </label>
                        <label className="flex items-center gap-2 text-xs">
                          <input type="radio" name="q3" className="text-blue-500" />
                          <span className="text-gray-400">No</span>
                        </label>
                        <label className="flex items-center gap-2 text-xs">
                          <input type="radio" name="q3" className="text-blue-500" />
                          <span className="text-gray-400">Unable to Respond</span>
                        </label>
                      </div>
                    </div>

                    {/* Question 4 */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-gray-600 rounded-full flex items-center justify-center text-xs font-bold">4</div>
                        <p className="text-xs text-white">Does the English translation provide clear and understandable instructions for the next steps in the financial advising process?</p>
                      </div>
                      <div className="ml-8 space-y-1">
                        <label className="flex items-center gap-2 text-xs">
                          <input type="radio" name="q4" className="text-blue-500" defaultChecked />
                          <span className="text-white">Yes</span>
                        </label>
                        <label className="flex items-center gap-2 text-xs">
                          <input type="radio" name="q4" className="text-blue-500" />
                          <span className="text-gray-400">No</span>
                        </label>
                        <label className="flex items-center gap-2 text-xs">
                          <input type="radio" name="q4" className="text-blue-500" />
                          <span className="text-gray-400">Unable to Respond</span>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VerifyWithHiTL;