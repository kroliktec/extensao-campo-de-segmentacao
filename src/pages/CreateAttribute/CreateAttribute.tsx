import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { Box, Button, TextField, Typography } from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { setContactAttributes } from "../../api/chatlabel/contacts/contacts";
import { useAttendance } from "../../context/AttendanceContext";
import { hostpath } from "../../main";

export function CreateAttribute() {
  const navigate = useNavigate();
  const { attendance } = useAttendance();
  const [attributeKey, setAttributeKey] = useState("");
  const [attributeValue, setAttributeValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!attendance) {
    return (
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
        }}
      >
        <Box
          sx={{
            width: "100%",
            // maxWidth: 520,
            borderRadius: 2,
            p: 4,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 3,
          }}
        >
          <Typography
            variant="h5"
            sx={{
              fontWeight: 700,
              color: "#1565c0",
              mb: 2,
              textAlign: "center",
              letterSpacing: "0.3px",
            }}
          >
            Selecione um atendimento primeiro
          </Typography>
          <Button
            variant="contained"
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate(hostpath)}
            sx={{ width: "100%", fontWeight: 600, borderRadius: 1.5 }}
          >
            Voltar
          </Button>
        </Box>
      </Box>
    );
  }

  const handleSave = async () => {
    if (!attributeKey.trim() || !attributeValue.trim()) {
      alert("Preencha o nome da chave e o valor do atributo");
      return;
    }

    setIsLoading(true);
    try {
      // Salvar o novo atributo
      await setContactAttributes(
        attendance.contato.id,
        [
          {
            Key: attributeKey,
            Value: attributeValue,
            Description: "",
          },
        ],
        attendance.canalId,
      );

      setSuccess(true);

      // Aguardar 1.5 segundos para mostrar a mensagem de sucesso
      setTimeout(() => {
        navigate(hostpath);
      }, 1500);
    } catch (error) {
      console.error("Erro ao salvar atributo:", error);
      alert("Erro ao salvar atributo. Tente novamente.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "start",
        justifyContent: "start",
        minHeight: "100vh",
        width: "88%",
        marginRight: "5px",
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: 520,
          // backgroundColor: "white",
          borderRadius: 2,
          p: 4,
          // boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 3,
        }}
      >
        {success ? (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 2,
            }}
          >
            <CheckCircleIcon sx={{ fontSize: 60, color: "#4caf50" }} />
            <Typography
              variant="h6"
              sx={{
                fontWeight: 600,
                color: "#9c27b0",
                textAlign: "center",
                letterSpacing: "0.3px",
              }}
            >
              Atributo criado com sucesso!
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: "#999",
                textAlign: "center",
              }}
            >
              Redirecionando para a página anterior...
            </Typography>
          </Box>
        ) : (
          <>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                mb: 1,
                color: "black",
                textAlign: "center",
                letterSpacing: "0.3px",
              }}
            >
              Criar Novo Atributo
            </Typography>

            <Typography
              variant="body2"
              sx={{
                color: "#999",
                mb: 1.5,
                textAlign: "center",
              }}
            >
              Preencha os dados abaixo para criar um novo atributo
            </Typography>
            <Typography
              variant="caption"
              sx={{
                color: "#d32f2f",
                mb: 2,
                textAlign: "center",
                display: "block",
                fontWeight: 500,
              }}
            >
              Atenção: se você informar o nome de um atributo que já existe, o
              novo valor irá sobrescrever o anterior.
            </Typography>

            <TextField
              fullWidth
              label="Nome da Chave"
              placeholder="Ex: CPF, RG, Email"
              value={attributeKey}
              onChange={(e) => setAttributeKey(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSave();
              }}
              disabled={isLoading}
              sx={{ mb: 2, fontWeight: 500, fontSize: "1rem" }}
              variant="outlined"
            />

            <TextField
              fullWidth
              label="Valor do Atributo"
              placeholder="Ex: 123.456.789-00"
              value={attributeValue}
              onChange={(e) => setAttributeValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSave();
              }}
              disabled={isLoading}
              sx={{ mb: 3, fontWeight: 500, fontSize: "1rem" }}
              variant="outlined"
              multiline
              rows={3}
            />

            <Box
              sx={{
                display: "flex",
                gap: 2,
                width: "100%",
              }}
            >
              <Button
                fullWidth
                variant="outlined"
                startIcon={<ArrowBackIcon />}
                onClick={() => navigate(hostpath)}
                disabled={isLoading}
                sx={{ borderRadius: 1.5, fontWeight: 600 }}
              >
                Cancelar
              </Button>

              <Button
                fullWidth
                variant="contained"
                color="secondary"
                onClick={handleSave}
                disabled={isLoading}
                sx={{ borderRadius: 1.5, fontWeight: 600 }}
              >
                {isLoading ? "Salvando..." : "Salvar Atributo"}
              </Button>
            </Box>
          </>
        )}
      </Box>
    </Box>
  );
}
