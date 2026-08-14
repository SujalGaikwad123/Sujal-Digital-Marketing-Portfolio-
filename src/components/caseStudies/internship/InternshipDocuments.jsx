import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import { Container, Row, Col, Button, Badge } from "react-bootstrap";

import {
  FileText,
  Eye,
  Download,
  FileSpreadsheet,
  FileArchive,
  X,
} from "lucide-react";

import * as XLSX from "xlsx";
import { renderAsync } from "docx-preview";

import "./InternshipDocuments.scss";


// ======================================================
// CARD ANIMATION
// ======================================================

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },

  show: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};


// ======================================================
// ICON
// ======================================================

const getIcon = (type = "") => {
  switch (type.toLowerCase()) {
    case "pdf":
      return <FileText size={22} />;

    case "docx":
      return <FileArchive size={22} />;

    case "xlsx":
    case "excel":
      return <FileSpreadsheet size={22} />;

    default:
      return <FileText size={22} />;
  }
};


// ======================================================
// INTERNSHIP DOCUMENTS
// ======================================================

const InternshipDocuments = ({ project }) => {
  const [selectedDocument, setSelectedDocument] = useState(null);

  const [previewError, setPreviewError] = useState("");

  const [spreadsheetRows, setSpreadsheetRows] = useState([]);

  const [isLoadingPreview, setIsLoadingPreview] = useState(false);


  // ======================================================
  // OPEN
  // ======================================================

  const handlePreview = (document) => {
    setPreviewError("");

    setSpreadsheetRows([]);

    setIsLoadingPreview(false);

    setSelectedDocument(document);
  };


  // ======================================================
  // CLOSE
  // ======================================================

  const handleClosePreview = () => {
    setSelectedDocument(null);

    setPreviewError("");

    setSpreadsheetRows([]);

    setIsLoadingPreview(false);
  };


  // ======================================================
  // DOCUMENT PREVIEW
  // ======================================================

  useEffect(() => {
    if (!selectedDocument) {
      return;
    }

    const renderDocument = async () => {
      try {
        setPreviewError("");

        setSpreadsheetRows([]);

        setIsLoadingPreview(true);

        const type = selectedDocument.type?.toLowerCase();

        const fileUrl = selectedDocument.file;


        // ==================================================
        // PDF
        // ==================================================

        if (type === "pdf") {
          setIsLoadingPreview(false);
          return;
        }


        // ==================================================
        // FETCH
        // ==================================================

        const response = await fetch(fileUrl, {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error(
            `Unable to load document (${response.status})`
          );
        }


      
        // ==================================================
        // XLSX
        // ==================================================

        if (
          type === "xlsx" ||
          type === "excel"
        ) {
          const arrayBuffer =
            await response.arrayBuffer();

          const workbook = XLSX.read(
            arrayBuffer,
            {
              type: "array",
              raw: true,
            }
          );

          if (!workbook.SheetNames.length) {
            throw new Error(
              "No worksheet found."
            );
          }

          const firstSheet =
            workbook.Sheets[
              workbook.SheetNames[0]
            ];

          const rows =
            XLSX.utils.sheet_to_json(
              firstSheet,
              {
                header: 1,
                defval: "",
                raw: false,
              }
            );

          if (!rows.length) {
            throw new Error(
              "No data found in the spreadsheet."
            );
          }

          setSpreadsheetRows(rows);

          setIsLoadingPreview(false);

          return;
        }


        // ==================================================
        // DOCX
        // ==================================================

        if (type === "docx") {
          const blob = await response.blob();

          setIsLoadingPreview(false);

          /*
            DOCX rendering is intentionally handled
            separately by the preview container below.
          */

          const reader = new FileReader();

          reader.onload = async () => {
            try {
              const container =
                document.getElementById(
                  "docx-preview-container"
                );

              if (!container) {
                return;
              }

              container.innerHTML = "";

              await renderAsync(
                blob,
                container,
                undefined,
                {
                  className:
                    "document-docx-preview",

                  inWrapper: true,

                  ignoreWidth: false,

                  ignoreHeight: false,

                  breakPages: true,

                  renderHeaders: true,

                  renderFooters: true,

                  renderFootnotes: true,

                  renderEndnotes: true,
                }
              );
            } catch (error) {
              console.error(
                "DOCX preview error:",
                error
              );

              setPreviewError(
                "Unable to render the DOCX document."
              );
            }
          };

          reader.readAsArrayBuffer(blob);

          return;
        }


        // ==================================================
        // UNSUPPORTED
        // ==================================================

        throw new Error(
          `Preview is not supported for ${selectedDocument.type}.`
        );

      } catch (error) {
        console.error(
          "Document preview error:",
          error
        );

        setPreviewError(
          error?.message ||
            "Unable to preview this document."
        );

        setIsLoadingPreview(false);
      }
    };

    renderDocument();

  }, [selectedDocument]);


  // ======================================================
  // RENDER
  // ======================================================

  return (
    <section className="internship-documents">

      <Container>

        {/* ==================================================
            HEADING
        ================================================== */}

        <motion.div
          className="documents-heading"

          variants={fadeUp}

          initial="hidden"

          whileInView="show"

          viewport={{ once: true }}
        >
          <span>
            Research & Reports
          </span>

          <h2>
            Internship Documents
          </h2>

          <p>
            Every report below was prepared during my
            internship. These include SEO audits,
            competitor research, keyword research,
            content planning and strategy documents
            used throughout the project.
          </p>
        </motion.div>


        {/* ==================================================
            DOCUMENT CARDS
        ================================================== */}

        <Row className="g-4">

          {project.documents?.map(
            (doc, index) => (

              <Col
                lg={4}
                md={6}
                key={index}
              >

                <motion.div
                  variants={fadeUp}

                  initial="hidden"

                  whileInView="show"

                  viewport={{
                    once: true,
                  }}

                  transition={{
                    delay: index * 0.08,
                  }}
                >

                  <div className="document-card">

                    <div className="document-top">

                      <div className="document-icon">
                        {getIcon(doc.type)}
                      </div>

                      <Badge bg="dark">
                        {doc.type.toUpperCase()}
                      </Badge>

                    </div>


                    <h3>
                      {doc.title}
                    </h3>


                    <p>
                      {doc.description}
                    </p>


                    <div className="document-info">

                      <div>
                        <small>
                          Tool Used
                        </small>

                        <strong>
                          {doc.tool}
                        </strong>
                      </div>


                      <div>
                        <small>
                          Category
                        </small>

                        <strong>
                          {doc.category}
                        </strong>
                      </div>

                    </div>


                    <div className="document-buttons">

                      <Button
                        variant="light"
                        onClick={() =>
                          handlePreview(doc)
                        }
                      >
                        <Eye size={18} />

                        Preview
                      </Button>


                      <Button
                        variant="primary"
                        href={doc.file}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Download size={18} />

                        Download
                      </Button>

                    </div>

                  </div>

                </motion.div>

              </Col>

            )
          )}

        </Row>


        {/* ==================================================
            PREVIEW MODAL
        ================================================== */}

        {selectedDocument && (

          <div
            className="document-preview-overlay"

            onClick={
              handleClosePreview
            }
          >

            <motion.div
              className="document-preview-modal"

              initial={{
                opacity: 0,

                scale: 0.9,

                y: 40,
              }}

              animate={{
                opacity: 1,

                scale: 1,

                y: 0,
              }}

              transition={{
                duration: 0.35,
              }}

              onClick={(event) =>
                event.stopPropagation()
              }
            >

              {/* ==================================================
                  HEADER
              ================================================== */}

              <div className="preview-header">

                <div>

                  <Badge bg="primary">
                    {selectedDocument.category}
                  </Badge>

                  <h3>
                    {selectedDocument.title}
                  </h3>

                </div>


                <button
                  type="button"

                  className="close-preview"

                  onClick={
                    handleClosePreview
                  }

                  aria-label="Close preview"
                >
                  <X size={22} />
                </button>

              </div>


              {/* ==================================================
                  BODY
              ================================================== */}

              <div className="preview-body">

                {/* ==================================================
                    PDF
                ================================================== */}

                {selectedDocument.type?.toLowerCase() ===
                  "pdf" && (

                  <iframe
                    src={`${selectedDocument.file}#toolbar=0&navpanes=0`}

                    title={
                      selectedDocument.title
                    }

                    width="100%"

                    height="650"

                    frameBorder="0"
                  />

                )}


                {/* ==================================================
                    SPREADSHEET
                ================================================== */}

                {(
                  selectedDocument.type?.toLowerCase() ===
                    "xlsx" ||
                  selectedDocument.type?.toLowerCase() ===
                    "excel") && (

                  <div className="spreadsheet-preview">

                    {isLoadingPreview && (
                      <div className="preview-loading">
                        Loading document...
                      </div>
                    )}


                    {!isLoadingPreview &&
                      spreadsheetRows.length > 0 && (

                        <div className="spreadsheet-table-wrapper">

                          <table className="spreadsheet-table">

                            <thead>

                              <tr>

                                {spreadsheetRows[0].map(
                                  (
                                    cell,
                                    columnIndex
                                  ) => (

                                    <th
                                      key={
                                        columnIndex
                                      }
                                    >
                                      {String(
                                        cell ?? ""
                                      )}
                                    </th>

                                  )
                                )}

                              </tr>

                            </thead>


                            <tbody>

                              {spreadsheetRows
                                .slice(1)
                                .map(
                                  (
                                    row,
                                    rowIndex
                                  ) => (

                                    <tr
                                      key={
                                        rowIndex
                                      }
                                    >

                                      {spreadsheetRows[0].map(
                                        (
                                          _,
                                          columnIndex
                                        ) => (

                                          <td
                                            key={
                                              columnIndex
                                            }
                                          >
                                            {String(
                                              row[
                                                columnIndex
                                              ] ?? ""
                                            )}
                                          </td>

                                        )
                                      )}

                                    </tr>

                                  )
                                )}

                            </tbody>

                          </table>

                        </div>

                      )}

                  </div>

                )}


                {/* ==================================================
                    DOCX
                ================================================== */}

                {selectedDocument.type?.toLowerCase() ===
                  "docx" && (

                  <div
                    id="docx-preview-container"
                    className="document-render-container"
                  />

                )}


                {/* ==================================================
                    ERROR
                ================================================== */}

                {previewError && (

                  <div className="document-preview-error">

                    <FileText size={42} />

                    <h4>
                      Preview unavailable
                    </h4>

                    <p>
                      {previewError}
                    </p>

                    <Button
                      variant="primary"
                      href={
                        selectedDocument.file
                      }
                      target="_blank"
                      rel="noreferrer"
                    >
                      Open Document
                    </Button>

                  </div>

                )}

              </div>


              {/* ==================================================
                  FOOTER
              ================================================== */}

              <div className="preview-footer">

                <Button
                  variant="outline-light"

                  onClick={
                    handleClosePreview
                  }
                >
                  Close
                </Button>


                <Button
                  variant="primary"

                  href={
                    selectedDocument.file
                  }

                  target="_blank"

                  rel="noreferrer"
                >
                  <Download size={18} />

                  Download Document
                </Button>

              </div>

            </motion.div>

          </div>

        )}

      </Container>

    </section>
  );
};


export default InternshipDocuments;