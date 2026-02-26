import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import {
  Box,
  Button,
  CircularProgress,
  Divider,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getContactAttributes } from "./api/chatlabel/contacts/contacts";
import { Attribute } from "./api/chatlabel/types/user-attributes.type";
import "./App.css";
import { ContactAttributes } from "./components/ContactAttributes/ContactAttributes";
import initializeExtension from "./components/extension/Extension";
import { useAttendance } from "./context/AttendanceContext";

function App() {
  const { attendance, setAttendance } = useAttendance();
  const [contractAttributes, setContractAttributes] = useState<Attribute[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    initializeExtension(setAttendance);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!attendance) return;
    setIsLoading(true);
    (async () => {
      const contactAtbs = await getContactAttributes(
        attendance.contato.id,
        attendance.canalId,
      );
      if (contactAtbs.length) {
        setContractAttributes(contactAtbs);
      } else {
        setContractAttributes([]);
      }
      setIsLoading(false);
    })();
  }, [attendance]);

  const fetchAttributes = async () => {
    if (!attendance) return;
    setIsLoading(true);
    const contactAtbs = await getContactAttributes(
      attendance.contato.id,
      attendance.canalId,
    );
    setContractAttributes(contactAtbs.length ? contactAtbs : []);
    setIsLoading(false);
  };

  return (
    <>
      <div className="app">
        <Box mt={1} width={"88%"} boxShadow={"0 0 0 black"}>
          <Divider variant="middle" sx={{ mt: 2 }} />
          {attendance ? (
            <Link to={"/create-attribute"}>
              <Button
                sx={{ width: "100%", mb: "2%" }}
                startIcon={<AddCircleOutlineIcon />}
                variant="contained"
                color="secondary"
                type="button"
              >
                Novo Atributo
              </Button>
            </Link>
          ) : (
            <Button
              sx={{ width: "100%", mb: "2%" }}
              startIcon={<AddCircleOutlineIcon />}
              variant="contained"
              color="secondary"
              type="button"
              disabled={true}
            >
              Novo Atributo
            </Button>
          )}
          <Divider variant="middle" sx={{ mt: 2 }} />

          {isLoading ? (
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                py: 6,
                gap: 2,
              }}
            >
              <Box sx={{ position: "relative", display: "inline-flex" }}>
                <CircularProgress
                  size={60}
                  sx={{
                    color: "#a419d2",
                  }}
                />
                <Box
                  sx={{
                    top: 0,
                    left: 0,
                    bottom: 0,
                    right: 0,
                    position: "absolute",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                ></Box>
              </Box>
              <Typography
                sx={{
                  fontSize: "0.95rem",
                  color: "#666",
                  fontWeight: 500,
                  letterSpacing: "0.5px",
                  animation: "pulse 1.5s ease-in-out infinite",
                  "@keyframes pulse": {
                    "0%, 100%": { opacity: 0.6 },
                    "50%": { opacity: 1 },
                  },
                }}
              >
                Carregando atributos...
              </Typography>
            </Box>
          ) : (
            <>
              {!isLoading && attendance && contractAttributes.length > 0 && (
                <ContactAttributes
                  canalId={attendance.canalId}
                  contactId={attendance.contato.id}
                  attributes={contractAttributes}
                  onRefresh={fetchAttributes}
                />
              )}
              {attendance && contractAttributes.length === 0 && (
                <Typography
                  variant="h1"
                  sx={{
                    fontWeight: 600,
                    color: "#424242",
                    mt: 2.5,
                    fontSize: "1rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.3px",
                    textAlign: "center",
                  }}
                >
                  Contato não possui atributos ainda
                </Typography>
              )}
              {!attendance && contractAttributes.length === 0 && (
                <Typography
                  variant="h1"
                  sx={{
                    fontWeight: 600,
                    color: "#424242",
                    mt: 2.5,
                    fontSize: "1rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.3px",
                    textAlign: "center",
                  }}
                >
                  Selecione um atendimento
                </Typography>
              )}
            </>
          )}
        </Box>
      </div>
    </>
  );
}

export default App;
