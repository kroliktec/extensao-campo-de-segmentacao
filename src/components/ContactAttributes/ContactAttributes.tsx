import { DeleteOutline } from "@mui/icons-material";
import { Box, Button, Grid, TextField, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { setContactAttributes } from "../../api/chatlabel/contacts/contacts";
import { Attribute } from "../../api/chatlabel/types/user-attributes.type";
import { confirmDialogWlClient } from "../../api/wl-client/wl.utils";

interface ContactAttributesProps {
  attributes: Attribute[];
  contactId: string;
  canalId: string;
  onRefresh?: () => void;
}

export function ContactAttributes({
  attributes,
  contactId,
  canalId,
  onRefresh,
}: ContactAttributesProps) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [activeKey, setActiveKey] = useState<string | null>(null);

  useEffect(() => {
    if (
      !values ||
      !activeKey ||
      !canalId ||
      !contactId ||
      attributes.length < 1
    )
      return;

    const handler = setTimeout(() => {
      const att = attributes.find((a) => a.Key === activeKey);
      if (att) {
        saveAttribute(
          contactId,
          {
            ...att,
            Value: values[activeKey],
          },
          canalId,
        );
      }
    }, 700);
    return () => clearTimeout(handler);
  }, [values, activeKey, canalId, contactId, attributes]);

  useEffect(() => {
    const initialValues = attributes.reduce(
      (acc, attr) => {
        acc[attr.Key] = attr.Value;
        return acc;
      },
      {} as Record<string, string>,
    );
    setValues(initialValues);
  }, [attributes]);

  if (!attributes || attributes.length === 0) return null;

  const sortedAttributes = [...attributes].sort((a, b) =>
    a.Key.localeCompare(b.Key),
  );

  const handleChange = (key: string, newValue: string) => {
    setActiveKey(key);
    setValues((prev) => ({ ...prev, [key]: newValue }));
  };

  const handleDelete = async (key: string) => {
    await confirmDialogWlClient({
      title: "Atenção!",
      text: `Realmente deseja deletar o atributo ${key}?`,
      callback: (confim) => {
        if (confim)
          saveAttribute(
            contactId,
            {
              Key: key,
              Value: "",
              Description: "",
            },
            canalId,
          );
        if (onRefresh) onRefresh();
      },
    });
  };

  const saveAttribute = async (
    contactId: string,
    att: Attribute,
    canalId: string,
  ) => {
    await setContactAttributes(contactId, [att], canalId);
  };

  return (
    <Box mt={3} width={"100%"}>
      <Grid container spacing={2} width={"100%"}>
        {sortedAttributes.map((attribute) => (
          <Grid key={contactId + attribute.Key} width={"100%"}>
            <Box
              sx={{
                p: 2.5,
                borderRadius: 1.5,
                backgroundColor: "#fafafa",
                border: "1px solid #e5e5e5",
                transition: "all 0.2s ease",
                "&:hover": {
                  backgroundColor: "#f5f5f5",
                  borderColor: "#d0d0d0",
                  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.08)",
                },
                display: "flex",
                flexDirection: "column",
                gap: 1.5,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  mb: 1,
                }}
              >
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 600,
                    color: "#424242",
                    fontSize: "0.8rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.3px",
                  }}
                >
                  {attribute.Key}
                </Typography>
                <Button
                  variant="outlined"
                  color="error"
                  size="small"
                  sx={{
                    minWidth: 0,
                    px: 1.5,
                    borderRadius: 1.5,
                    fontWeight: 600,
                  }}
                  onClick={() => handleDelete(attribute.Key)}
                >
                  {/* Apagar */}
                  <DeleteOutline></DeleteOutline>
                </Button>
              </Box>

              <TextField
                fullWidth
                size="small"
                value={values[attribute.Key] || ""}
                onChange={(e) => handleChange(attribute.Key, e.target.value)}
                variant="standard"
                placeholder="Digite o valor"
                sx={{
                  mb: attribute.Description ? 1.5 : 0,
                  "& .MuiInput-underline:before": {
                    borderBottomColor: "#e0e0e0",
                  },
                  "& .MuiInput-underline:hover:before": {
                    borderBottomColor: "#bdbdbd",
                  },
                  "& .MuiInput-underline:after": {
                    borderBottomColor: "#1976d2",
                  },
                }}
              />

              {attribute.Description && (
                <Typography
                  variant="caption"
                  sx={{
                    display: "block",
                    color: "#9e9e9e",
                    fontSize: "0.75rem",
                    marginTop: 1,
                  }}
                >
                  {attribute.Description}
                </Typography>
              )}
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
