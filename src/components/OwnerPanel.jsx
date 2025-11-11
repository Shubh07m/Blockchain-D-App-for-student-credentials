import React from 'react';
import { LoadingSpinner, AlertBox } from './ui';

export const OwnerPanel = ({ contract, provider }) => {
  const [uniAddress, setUniAddress] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const handleTransaction = async (action) => {
    if (!contract || !ethers.isAddress(uniAddress)) {
      setMessage({ type: 'error', text: 'Please enter a valid Ethereum address.' });
      return;
    }
    setIsLoading(true);
    setMessage({ type: 'info', text: 'Submitting transaction... Please confirm in your wallet.' });
    try {
      const tx = await contract[action](uniAddress);
      setMessage({ type: 'info', text: 'Transaction submitted. Waiting for confirmation...' });
      await tx.wait();
      setMessage({ type: 'success', text: `University ${action === 'addUniversity' ? 'added' : 'removed'} successfully!` });
      setUniAddress('');
    } catch (err) {
      console.error(`Error with ${action}:`, err);
      setMessage({ type: 'error', text: err.reason || 'Transaction failed. Please check console for details.' });
    }
    setIsLoading(false);
  };

  return (
    <div className="bg-white border border-gray-200 p-6 rounded-xl shadow-sm space-y-6">
      <div className="flex items-center space-x-3">
        <div className="bg-blue-100 p-2 rounded-lg">
          <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 250 250">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Admin Dashboard</h2>
      </div>
      
      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label htmlFor="uniAddress" className="block text-sm font-medium text-gray-700 mb-1">
            University Ethereum Address
          </label>
          <div className="mt-1 relative rounded-md shadow-sm">
            <input
              id="uniAddress"
              type="text"
              value={uniAddress}
              onChange={(e) => setUniAddress(e.target.value)}
              placeholder="0x..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
        
        <div className="flex space-x-4">
          <button
            onClick={() => handleTransaction('addUniversity')}
            disabled={isLoading}
            className="flex-1 bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex justify-center items-center space-x-2"
          >
            {isLoading ? (
              <>
                <LoadingSpinner />
                <span>Processing...</span>
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 250 250">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                <span>Add University</span>
              </>
            )}
          </button>
          
          <button
            onClick={() => handleTransaction('removeUniversity')}
            disabled={isLoading}
            className="flex-1 bg-red-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex justify-center items-center space-x-2"
          >
            {isLoading ? (
              <>
                <LoadingSpinner />
                <span>Processing...</span>
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 250 250">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                <span>Remove University</span>
              </>
            )}
          </button>
        </div>
      </form>

      {message && (
        <AlertBox 
          type={message.type} 
          message={message.text} 
          onClose={() => setMessage(null)} 
        />
      )}
    </div>
  );
};