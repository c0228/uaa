import React from "react";
import './index.css';

const ConfirmCode = () =>{
 return (<>
  <span id="vault-unlocked" className="position-absolute"></span>
  <span id="download-started" className="position-absolute"></span>
  <input type="checkbox" id="vault-unlock-toggle" className="vault-state-checkbox" aria-hidden="true" />

  <main id="vault-gate" className="container pb-5 vault-controller">
    <div className="row justify-content-center">
      <div className="col-xl-10">
        <div className="verification-gate-card">

          {/* Top Gate Status Header  */}
          <div className="gate-header-bar">
            <div className="d-flex align-items-center gap-2">
              <i className="fa fa-server text-primary"></i>
              <span className="fw-bold small text-dark">Vault Node: <span className="mono-font text-muted">US-EAST-VAULT-04</span></span>
            </div>

            {/* Dynamic Pure-CSS Status Indicator */}
            <div>
              <span className="badge bg-warning text-dark px-3 py-2 rounded-pill fw-bold status-badge-locked">
                <i className="fa fa-lock me-1"></i> VAULT LOCKED &mdash; EMAIL CODE REQUIRED
              </span>
              <span className="badge bg-success text-white px-3 py-2 rounded-pill fw-bold status-badge-unlocked">
                <i className="fa fa-unlock-alt me-1"></i> AUTHENTICATED &mdash; VAULT UNLOCKED
              </span>
            </div>
          </div>

          {/* ================================================================
               STATE A: LOCKED CONFIRMATION CODE VERIFICATION GATE
               ================================================================ */}
          <div className="locked-gate-body p-4 p-md-5">
            <div className="row align-items-center g-4">
              <div className="col-lg-6">
                <span className="section-eyebrow">Two-Factor Dispatch Verification</span>
                <h2 className="fw-bold h3 mb-3">Enter Your Email Confirmation Code</h2>
                <p className="text-muted small mb-3">
                  When your dataset completes our 5-step waterfall hygiene pipeline, NexusData Intelligence dispatches an encrypted <strong>Confirmation Code</strong> to your registered corporate inbox.
                </p>
                <div className="p-3 rounded-3 bg-light border small mb-3">
                  <div className="fw-bold text-dark mb-1"><i className="fa fa-envelope-open-o text-primary me-1"></i> Sample Dispatch Format:</div>
                  <div className="text-muted">Subject: <span className="text-dark">[NexusData Vault] Your Dataset Archive is Ready</span></div>
                  <div className="text-muted">Confirmation Code: <code className="fw-bold text-primary">NDX-8492-VAULT</code></div>
                </div>
                <ul className="list-unstyled small text-muted mb-0 d-flex flex-column gap-2">
                  <li><i className="fa fa-check-circle text-success me-2"></i>Each ZIP archive contains standardized <strong>1,000-row Excel workbooks</strong>.</li>
                  <li><i className="fa fa-check-circle text-success me-2"></i>Each Excel workbook is divided into <strong>100-row spreadsheet tabs</strong>.</li>
                  <li><i className="fa fa-clock-o text-warning me-2"></i><strong>2-Hour Auto-Delete:</strong> Files purge 120 minutes post-download.</li>
                </ul>
              </div>

              <div className="col-lg-6">
                <div className="p-4 rounded-4 border bg-white shadow-sm">
                  <label for="confirmationCodeInput" className="form-label fw-bold small text-uppercase text-muted d-block text-center mb-2">
                    Confirmation Code (Sent via Email)
                  </label>

                  {/* Pure CSS Pattern Validation Input */}
                  <input
                    type="text"
                    id="confirmationCodeInput"
                    className="form-control code-input-box"
                    placeholder="NDX-8492-VAULT"
                    pattern="[A-Za-z0-9\-]{6,20}"
                    maxlength="20"
                    autocomplete="off"
                    aria-describedby="codeFormatHint" />

                  <div id="codeFormatHint" className="code-validation-hint">
                    <div style={{ width:'10%' }}>
                        <i className="fa fa-info-circle" style={{ fontSize:'16px', paddingLeft:'1rem', marginRight:'1rem' }}></i>
                    </div>
                    <div style={{ width:'90%' }}>
                        <span>Enter your 6-20 character alphanumeric code</span>
                    </div>
                  </div>

                  <div className="unlock-actions-wrap mt-4">
                    <label for="vault-unlock-toggle" className="btn-unlock-vault" role="button" tabindex="0">
                      <i className="fa fa-key"></i> Verify Code &amp; Reveal Download Links
                    </label>
                  </div>

                </div>
              </div>
            </div>
          </div>

          {/* ================================================================
               STATE B: UNLOCKED DOWNLOAD VAULT & ZIP ARCHIVES
               ================================================================ */}
          <div className="unlocked-vault-workspace p-4 p-md-5">

            {/* Pure CSS Alert Banner Triggered When User Clicks Download */}
            <div className="download-alert-box" role="alert">
              <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
                <div className="d-flex align-items-start gap-3">
                  <i className="fa fa-hourglass-half text-danger fs-3 mt-1"></i>
                  <div>
                    <h5 className="fw-bold text-danger h6 mb-1">Download Triggered &mdash; 2-Hour Ephemeral Destruction Countdown Active!</h5>
                    <p className="small text-dark mb-0">
                      Your encrypted <span className="mono-font fw-bold">.ZIP</span> transfer has been logged. Per our zero-retention security SLA, this archive will be <strong>permanently deleted from staging servers in exactly 02:00:00 hours</strong>. Please save all <span className="mono-font">.xlsx</span> files locally immediately.
                    </p>
                  </div>
                </div>
                <a href="#vault-unlocked" className="btn btn-sm btn-outline-danger fw-semibold flex-shrink-0">Dismiss Notice</a>
              </div>
            </div>

            {/* Verified Client Session Metadata Strip */}
            <div className="session-meta-strip mb-4">
              <div className="row g-3 align-items-center">
                <div className="col-sm-6 col-lg-3">
                  <div className="small text-muted">Dispatch Batch ID</div>
                  <div className="fw-bold mono-font text-dark">BATCH-2026-8841</div>
                </div>
                <div className="col-sm-6 col-lg-3">
                  <div className="small text-muted">Authentication Status</div>
                  <div className="fw-bold text-success"><i className="fa fa-check-circle me-1"></i> Email Code Verified</div>
                </div>
                <div className="col-sm-6 col-lg-3">
                  <div className="small text-muted">Post-Download Retention</div>
                  <div className="fw-bold text-danger"><i className="fa fa-clock-o me-1"></i> 2 Hours (120 Mins)</div>
                </div>
                <div className="col-sm-6 col-lg-3 text-lg-end">
                  <label for="vault-unlock-toggle" className="btn btn-outline-secondary btn-sm fw-semibold rounded-pill px-3" style={{ cursor: 'pointer' }}>
                    <i className="fa fa-lock me-1"></i> Lock Vault
                  </label>
                </div>
              </div>
            </div>

            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-3 gap-2">
              <div>
                <h3 className="fw-bold h4 mb-1">Available Encrypted ZIP Data Archives (3 Bundles)</h3>
                <p className="text-muted small mb-0">Each ZIP bundle contains standardized Excel (<span className="mono-font">.xlsx</span>) workbooks capped at <strong>1,000 rows/file</strong> and <strong>100 rows/tab</strong>.</p>
              </div>
              <span className="timer-warning-tag">
                <i className="fa fa-exclamation-triangle"></i> Files Auto-Delete 2 Hours After Download
              </span>
            </div>

            {/* ZIP ARCHIVE PACKAGES LIST */}
            <div className="d-flex flex-column gap-3">

              {/* ZIP PACKAGE 1 */}
              <div className="zip-package-card">
                <div className="row align-items-center g-4">
                  <div className="col-lg-8">
                    <div className="d-flex align-items-start gap-3">
                      <div className="zip-icon-box">
                        <i className="fa fa-file-archive-o"></i>
                      </div>
                      <div className="w-100">
                        <div className="d-flex flex-wrap align-items-center gap-2 mb-1">
                          <h4 className="fw-bold h6 mono-font mb-0 text-dark">NexusData_Enterprise_SaaS_DecisionMakers_Batch01.zip</h4>
                          <span className="badge bg-primary bg-opacity-10 text-primary">4.8 MB &bull; AES-256 ZIP</span>
                        </div>
                        <p className="text-muted small mb-2">
                          Verified VP Engineering, CTO &amp; Head of RevOps contacts across North American &amp; European B2B SaaS firms (Series B+).
                        </p>

                        {/* Excel Workbooks Included Inside This ZIP */}
                        <div className="d-flex flex-wrap gap-2 mb-2">
                          <span className="workbook-pill"><i className="fa fa-file-excel-o text-success"></i> SaaS_Leads_Part_01.xlsx (1,000 Rows &bull; 10 Tabs)</span>
                          <span className="workbook-pill"><i className="fa fa-file-excel-o text-success"></i> SaaS_Leads_Part_02.xlsx (1,000 Rows &bull; 10 Tabs)</span>
                          <span className="workbook-pill"><i className="fa fa-file-excel-o text-success"></i> SaaS_Leads_Part_03.xlsx (1,000 Rows &bull; 10 Tabs)</span>
                        </div>

                        <div className="checksum-box mono-font">
                          <strong>SHA-256:</strong> 9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="col-lg-4 text-lg-end">
                    <div className="p-3 rounded-3 bg-light border text-center">
                      <div className="small fw-bold text-dark mb-1">Total: 3 Excel Files (3,000 Rows)</div>
                      <div className="small text-muted mb-3">30 Spreadsheets &times; 100 Rows/Sheet</div>
                      <a href="#download-started" className="btn btn-primary w-100 py-2 fw-bold rounded-3 shadow-sm mb-2">
                        <i className="fa fa-download me-2"></i> Download ZIP Archive
                      </a>
                      <div className="text-danger fw-semibold" style={{ fontSize: '0.72rem' }}>
                        <i className="fa fa-clock-o me-1"></i> Auto-deletes 2 hrs after download click
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* ZIP PACKAGE 2 */}
              <div className="zip-package-card">
                <div className="row align-items-center g-4">
                  <div className="col-lg-8">
                    <div className="d-flex align-items-start gap-3">
                      <div className="zip-icon-box" style={{ background: 'var(--emerald-100)', color: 'var(--emerald-600)' }}>
                        <i className="fa fa-file-archive-o"></i>
                      </div>
                      <div className="w-100">
                        <div className="d-flex flex-wrap align-items-center gap-2 mb-1">
                          <h4 className="fw-bold h6 mono-font mb-0 text-dark">NexusData_EMEA_FinTech_Accounts_Enriched.zip</h4>
                          <span className="badge bg-success bg-opacity-10 text-success">3.2 MB &bull; GDPR Audited</span>
                        </div>
                        <p className="text-muted small mb-2">
                          UK &amp; DACH regulated FinTech &amp; Payments executives with Diamond-verified mobile dials, LinkedIn URLs, and tech stack flags.
                        </p>

                        {/* Excel Workbooks Included Inside This ZIP */}
                        <div className="d-flex flex-wrap gap-2 mb-2">
                          <span className="workbook-pill"><i className="fa fa-file-excel-o text-success"></i> EMEA_FinTech_01.xlsx (1,000 Rows &bull; 10 Tabs)</span>
                          <span className="workbook-pill"><i className="fa fa-file-excel-o text-success"></i> EMEA_FinTech_02.xlsx (1,000 Rows &bull; 10 Tabs)</span>
                        </div>

                        <div className="checksum-box mono-font">
                          <strong>SHA-256:</strong> 4b227777d4dd1fc61c6f884f48641d02b4d121d3fd328cb08b5531fcacdabf8a
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="col-lg-4 text-lg-end">
                    <div className="p-3 rounded-3 bg-light border text-center">
                      <div className="small fw-bold text-dark mb-1">Total: 2 Excel Files (2,000 Rows)</div>
                      <div className="small text-muted mb-3">20 Spreadsheets &times; 100 Rows/Sheet</div>
                      <a href="#download-started" className="btn btn-success w-100 py-2 fw-bold rounded-3 shadow-sm mb-2">
                        <i className="fa fa-download me-2"></i> Download ZIP Archive
                      </a>
                      <div className="text-danger fw-semibold" style={{ fontSize: '0.72rem' }}>
                        <i className="fa fa-clock-o me-1"></i> Auto-deletes 2 hrs after download click
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* ZIP PACKAGE 3 */}
              <div className="zip-package-card">
                <div className="row align-items-center g-4">
                  <div className="col-lg-8">
                    <div className="d-flex align-items-start gap-3">
                      <div className="zip-icon-box" style={{ background: '#EEF2FF', color: '#4F46E5' }}>
                        <i className="fa fa-file-archive-o"></i>
                      </div>
                      <div className="w-100">
                        <div className="d-flex flex-wrap align-items-center gap-2 mb-1">
                          <h4 className="fw-bold h6 mono-font mb-0 text-dark">NexusData_HighIntent_Cloud_Buyers_Q4.zip</h4>
                          <span className="badge bg-dark text-white">1.7 MB &bull; Single Workbook</span>
                        </div>
                        <p className="text-muted small mb-2">
                          Accounts exhibiting active G2 category comparison &amp; Bombora Surge intent for Cloud Security &amp; Data Warehousing.
                        </p>

                        {/* Excel Workbook Included Inside This ZIP */}
                        <div className="d-flex flex-wrap gap-2 mb-2">
                          <span className="workbook-pill"><i className="fa fa-file-excel-o text-success"></i> HighIntent_Cloud_01.xlsx (1,000 Rows &bull; 10 Tabs)</span>
                        </div>

                        <div className="checksum-box mono-font">
                          <strong>SHA-256:</strong> e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="col-lg-4 text-lg-end">
                    <div className="p-3 rounded-3 bg-light border text-center">
                      <div className="small fw-bold text-dark mb-1">Total: 1 Excel File (1,000 Rows)</div>
                      <div className="small text-muted mb-3">10 Spreadsheets &times; 100 Rows/Sheet</div>
                      <a href="#download-started" className="btn btn-primary w-100 py-2 fw-bold rounded-3 shadow-sm mb-2">
                        <i className="fa fa-download me-2"></i> Download ZIP Archive
                      </a>
                      <div className="text-danger fw-semibold" style={{ fontSize: '0.72rem' }}>
                        <i className="fa fa-clock-o me-1"></i> Auto-deletes 2 hrs after download click
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>{/* /zip-packages */}
          </div>{/* /unlocked-vault-workspace */}

        </div>
      </div>
    </div>
  </main>
  </>);
};

export default ConfirmCode;