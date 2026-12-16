
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import {
    Alert,
    Box,
    Button,
    Chip,
    IconButton,
    Paper,
    Stack,
    Tooltip,
    Typography,
    InputAdornment,
    TextField,
} from "@mui/material";

import {
    Refresh,
    Search,
    Clear,
    Add,
    Edit,
    Delete,
    ToggleOn,
    ToggleOff,
} from "@mui/icons-material";

import DataTable from "../../../common/DataTable/DataTable";
import { useAdminCountries } from "../../../../hooks/admin/country/useAdminCountries";
import { useToggleAdminCountryActivation } from "../../../../hooks/admin/country/useToggleAdminCountryActivation";

import CreateCountryDialog from "./CreateCountryDialog";
import UpdateCountryDialog from "./UpdateCountryDialog";

import { useConfirmDialog } from "../../../../hooks/useConfirmDialog";
import { useNotification } from "../../../../hooks/useNotification";

export default function AdminCountries() {
    const { t } = useTranslation();

    const [page, setPage] = useState(1);
    const [perPage, setPerPage] = useState(15);
    const [searchInput, setSearchInput] = useState("");
    const [search, setSearch] = useState("");

    const [createDialogOpen, setCreateDialogOpen] = useState(false);
    const [updateDialogOpen, setUpdateDialogOpen] = useState(false);
    const [selectedCountryForUpdate, setSelectedCountryForUpdate] =
        useState(null);

    const toggleActivationMutation = useToggleAdminCountryActivation();

    const { confirm } = useConfirmDialog();
    const { showNotification } = useNotification();

    useEffect(() => {
        const timer = setTimeout(() => {
            setSearch(searchInput.trim());
        }, 400);

        return () => clearTimeout(timer);
    }, [searchInput]);

    const {
        data,
        isLoading,
        isFetching,
        isError,
        error,
        refetch,
    } = useAdminCountries({
        page,
        perPage,
        search,
    });

    const countries = data?.data ?? [];
    const total = data?.meta?.total ?? 0;


    const handleToggleActivation = async (country) => {
        const willActivate = !country.is_active;

        const confirmed = await confirm({
            title: t("admin.countries.confirm.toggleTitle"),
            message: t("admin.countries.confirm.toggleMessage", {
                name: country.name,
                status: willActivate
                    ? t("admin.countries.status.active")
                    : t("admin.countries.status.inactive"),
            }),

            confirmText: willActivate
                ? t("admin.countries.actions.activate")
                : t("admin.countries.actions.deactivate"),

            cancelText: t("common.cancel"),

            confirmColor: willActivate ? "success" : "warning",
            icon: willActivate ? <ToggleOn /> : <ToggleOff />,
        });

        if (!confirmed) return;

        try {
            const response = await toggleActivationMutation.mutateAsync(
                country.id
            );

            showNotification(response.message, "success");
        } catch (error) {
            showNotification(
                error?.response?.data?.message || t("common.generalError"),
                "error"
            );
        }
    };

    const columns = [
        {
            field: "id",
            headerName: t("admin.countries.table.id"),
            width: 80,
            align: "center",
        },
        {
            field: "name",
            headerName: t("admin.countries.fields.name"),
            minWidth: 200,
        },
        {
            field: "code",
            headerName: t("admin.countries.fields.code"),
            minWidth: 120,
            align: "center",
            renderCell: (row) => row.code || "-",
        },
        {
            field: "is_active",
            headerName: t("admin.countries.fields.status"),
            minWidth: 130,
            align: "center",
            renderCell: (row) => (
                <Chip
                    size="small"
                    color={row.is_active ? "success" : "default"}
                    label={
                        row.is_active
                            ? t("admin.countries.status.active")
                            : t("admin.countries.status.inactive")
                    }
                />
            ),
        },
        {
            field: "actions",
            headerName: t("admin.countries.table.actions"),
            align: "center",
            minWidth: 150,
            sortable: false,
            renderCell: (row) => (
                <Stack
                    direction="row"
                    spacing={0.5}
                    justifyContent="center"
                >
                    <Tooltip
                        title={
                            row.is_active
                                ? t("admin.countries.actions.deactivate")
                                : t("admin.countries.actions.activate")
                        }
                    >
                        <IconButton
                            size="small"
                            color={row.is_active ? "warning" : "success"}
                            disabled={toggleActivationMutation.isPending}
                            onClick={() => handleToggleActivation(row)}
                        >
                            {row.is_active ? (
                                <ToggleOff fontSize="small" />
                            ) : (
                                <ToggleOn fontSize="small" />
                            )}
                        </IconButton>
                    </Tooltip>

                    <Tooltip title={t("admin.countries.actions.edit")}>
                        <IconButton
                            size="small"
                            color="primary"
                            onClick={() => {
                                setSelectedCountryForUpdate(row.id);
                                setUpdateDialogOpen(true);
                            }}
                        >
                            <Edit fontSize="small" />
                        </IconButton>
                    </Tooltip>

                </Stack>
            ),
        },
    ];

    return (
        <>
            <Paper
                sx={{
                    p: 3,
                    border: 1,
                    borderColor: "surface.border",
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        flexWrap: "wrap",
                        gap: 2,
                        mb: 3,
                    }}
                >
                    <Box>
                        <Typography variant="h5" sx={{ fontWeight: 800 }}>
                            {t("admin.countries.title")}
                        </Typography>

                        <Typography color="text.secondary" sx={{ mt: 1 }}>
                            {t("admin.countries.subtitle")}
                        </Typography>
                    </Box>

                    <Stack direction="row" spacing={1} alignItems="center">
                        <Button
                            variant="contained"
                            startIcon={<Add />}
                            onClick={() => setCreateDialogOpen(true)}
                        >
                            {t("admin.countries.create.submit")}
                        </Button>

                        <Tooltip title={t("common.refresh")}>
                            <span>
                                <IconButton
                                    onClick={() => refetch()}
                                    disabled={isFetching}
                                >
                                    <Refresh />
                                </IconButton>
                            </span>
                        </Tooltip>
                    </Stack>
                </Box>

                <Box sx={{ mb: 3 }}>
                    <TextField
                        fullWidth
                        size="small"
                        placeholder={t("admin.countries.searchPlaceholder")}
                        value={searchInput}
                        onChange={(event) => {
                            setSearchInput(event.target.value);
                            setPage(1);
                        }}
                        slotProps={{
                            input: {
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Search />
                                    </InputAdornment>
                                ),
                                endAdornment: searchInput && (
                                    <InputAdornment position="end">
                                        <IconButton
                                            size="small"
                                            onClick={() => {
                                                setSearchInput("");
                                                setPage(1);
                                            }}
                                            edge="end"
                                        >
                                            <Clear fontSize="small" />
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            },
                        }}
                    />
                </Box>

                {isError && (
                    <Alert
                        severity="error"
                        sx={{ mb: 3 }}
                        action={
                            <Button
                                color="inherit"
                                size="small"
                                onClick={() => refetch()}
                            >
                                {t("common.retry")}
                            </Button>
                        }
                    >
                        {error?.response?.data?.message ||
                            error?.message ||
                            t("admin.countries.loadError")}
                    </Alert>
                )}

                <DataTable
                    columns={columns}
                    rows={countries}
                    rowKey="id"
                    loading={isLoading || isFetching}
                    pagination
                    paginationMode="server"
                    page={page}
                    rowsPerPage={perPage}
                    rowsPerPageOptions={[5, 10, 15, 25, 50]}
                    totalRows={total}
                    onPageChange={setPage}
                    onRowsPerPageChange={(newPerPage) => {
                        setPerPage(newPerPage);
                        setPage(1);
                    }}
                    emptyMessage={t("admin.countries.empty")}
                />
            </Paper>

            <CreateCountryDialog
                open={createDialogOpen}
                onClose={() => setCreateDialogOpen(false)}
            />

            <UpdateCountryDialog
                open={updateDialogOpen}
                countryId={selectedCountryForUpdate}
                onClose={() => {
                    setUpdateDialogOpen(false);
                    setSelectedCountryForUpdate(null);
                }}
            />
        </>
    );
}
