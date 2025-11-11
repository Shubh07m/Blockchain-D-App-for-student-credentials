import React, { useState, useEffect } from 'react';
import { LoadingSpinner, AlertBox } from './ui';

export const StudentVerifierView = ({ contract, account }) => {
  const [myCredentials, setMyCredentials] = useState([]);
  const [isMyCredsLoading, setIsMyCredsLoading] = useState(true);
  const [searchId, setSearchId] = useState('');
  const [searchedCredential, setSearchedCredential] = useState(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verifyMessage, setVerifyMessage] = useState('');
  const [draftPost, setDraftPost] = useState('');
  const [isDrafting, setIsDrafting] = useState(false);
  const [activeTab, setActiveTab] = useState('my-credentials');

  useEffect(() => {
    const fetchMyCredentials = async () => {
      if (contract && account) {
        try {
          const ids = await contract.getStudentCredentialIds(account);
          const creds = await Promise.all(ids.map(id => contract.credentials(id)));
          setMyCredentials(creds);
        } catch (err) {
          console.error("Error fetching student credentials:", err);
        } finally {
          setIsMyCredsLoading(false);
        }
      }
    };
    fetchMyCredentials();
  }, [contract, account]);

  const handleVerify = async (e) => {
    e.preventDefault();
    if (!contract || searchId.trim() === '') {
      setVerifyMessage("Please enter a Credential ID.");
      return;
    }
    setIsVerifying(true);
    setSearchedCredential(null);
    setVerifyMessage('');
    try {
      const cred = await contract.credentials(searchId);
      if (cred.issueDate.toString() === '0') {
        setVerifyMessage(`Credential with ID #${searchId} was not found.`);
      } else {
        setSearchedCredential(cred);
      }
    } catch (err) {
      console.error("Error verifying credential:", err);
      setVerifyMessage("An error occurred. Please check the ID and try again.");
    } finally {
      setIsVerifying(false);
    }
  };

  const handleDraftPost = async (credentialType) => {
    setIsDrafting(true);
    setDraftPost('');
    const prompt = `Write a professional and enthusiastic LinkedIn post for a student announcing they have earned a "${credentialType}". Include placeholders like "[University Name]" and suggest relevant hashtags.`;
    const post = await callGeminiAPI(prompt);
    setDraftPost(post);
    setIsDrafting(false);
  };

  return (
    <div className="space-y-8">
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex" aria-label="Tabs">
            <button
              onClick={() => setActiveTab('my-credentials')}
              className={`w-1/2 py-4 px-1 text-center border-b-2 font-medium text-sm ${
                activeTab === 'my-credentials'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              My Credentials
            </button>
            <button
              onClick={() => setActiveTab('verify')}
              className={`w-1/2 py-4 px-1 text-center border-b-2 font-medium text-sm ${
                activeTab === 'verify'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Verify Credentials
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'my-credentials' ? (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">My Credentials</h3>
              {isMyCredsLoading ? (
                <div className="py-8">
                  <LoadingSpinner />
                </div>
              ) : myCredentials.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2">
                  {myCredentials.map(cred => (
                    <CredentialCard
                      key={cred.id.toString()}
                      cred={cred}
                      isStudentView={true}
                      handleDraftPost={handleDraftPost}
                      isDrafting={isDrafting}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <svg
                    className="mx-auto h-12 w-12 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 250 250"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  <h3 className="mt-2 text-sm font-medium text-gray-900">No credentials</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    No credentials have been issued to your address yet.
                  </p>
                </div>
              )}

              {draftPost && (
                <div className="mt-6 border-t pt-6">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">
                    Your Announcement Draft
                  </h4>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <textarea
                      value={draftPost}
                      readOnly
                      className="w-full h-40 p-2 border rounded-md bg-white"
                    />
                    <button
                      onClick={() => navigator.clipboard.writeText(draftPost)}
                      className="mt-2 inline-flex items-center px-3 py-1 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                      <svg
                        className="-ml-0.5 mr-2 h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 250 250"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"
                        />
                      </svg>
                      Copy to Clipboard
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Verify a Credential</h3>
              <form onSubmit={handleVerify} className="space-y-4">
                <div className="flex space-x-4">
                  <input
                    type="text"
                    value={searchId}
                    onChange={(e) => setSearchId(e.target.value)}
                    placeholder="Enter Credential ID"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button
                    type="submit"
                    disabled={isVerifying}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isVerifying ? (
                      <>
                        <LoadingSpinner />
                        <span className="ml-2">Verifying...</span>
                      </>
                    ) : (
                      <>
                        <svg
                          className="-ml-1 mr-2 h-5 w-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 250 250"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                          />
                        </svg>
                        <span>Verify</span>
                      </>
                    )}
                  </button>
                </div>
              </form>

              <div className="mt-6">
                {searchedCredential && (
                  <CredentialCard
                    cred={searchedCredential}
                    isStudentView={false}
                  />
                )}
                {verifyMessage && (
                  <AlertBox
                    type="info"
                    message={verifyMessage}
                    onClose={() => setVerifyMessage('')}
                  />
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};