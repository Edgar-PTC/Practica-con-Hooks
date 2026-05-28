import { useEffect, useState } from "react";

const API_URL = "https://retoolapi.dev/f1D0Zs/dataGrupo2A"

const useCantante = () => {
    const [activeTab, setActiveTab] = useState("list");
    const [dataCantantes, setDataCantantes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [ id, setId ] = useState("");
    const [ cantante, setCantante ] = useState("");
    const [ nacionalidad, setNacionalidad ] = useState("");
    const [ cancion, setCancion ] = useState("");

    const fetchCantantes = async () => {
        try {
            setLoading(true);
            setError('');
            
            const response = await fetch(API_URL);
            if(!response.ok){
                throw new Error("No se pudo obtener la información");        
            }

            const data = await response.json();
            setDataCantantes(data);
        } catch (error) {
            setError(fetchError.message || "Error al cargar los datos");
        }finally{
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCantantes();
    }, [])

    const resetForm = () => {
        setId("");
        setCantante("");
        setNacionalidad("");
        setCancion("");
    };

    const openCreateForm = () => {
        resetForm();
        setMessage("");
        setActiveTab("form");
    };

    const handleEdit = (item) => {
        setId(item.id);
        setCantante(item.cantante ?? "");
        setNacionalidad(item.nacionalidad ?? "");
        setCancion(item.cancion ?? "");
        setMessage("");
        setActiveTab("form");
    };

    const handleDelete = async (itemId) => {
        const shouldDelete =
        typeof window === "undefined"
            ? true
            : window.confirm("¿Deseas eliminar este registro?");
    
        if (!shouldDelete) {
        return;
        }
    
        try {
            setError("");
            setMessage("");

            const response = await fetch(`${API_URL}/${itemId}`, {
                method: "DELETE",
            });

            if (!response.ok) {
                throw new Error("No se pudo eliminar el registro");
            }

            setMessage("Registro eliminado correctamente");
            await fetchCantantes();

            if (String(id) === String(itemId)) {
                resetForm();
                setActiveTab("list");
            }
        } catch (deleteError) {
            setError(deleteError.message || "Error al eliminar el registro");
        }
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
    
        try {
            setSubmitting(true);
            setError("");
            setMessage("");
        
            const payload = {
                cancion: cancion,
                nacionalidad: nacionalidad,
                cantante: cantante
            };
        
            const response = await fetch(id ? `${API_URL}/${id}` : API_URL, {
                method: id ? "PUT" : "POST",
                headers: {
                "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            });
        
            if (!response.ok) {
                throw new Error(id ? "No se pudo actualizar" : "No se pudo crear");
            }
        
            setMessage(
                id
                ? "Registro actualizado correctamente"
                : "Registro creado correctamente",
            );
            resetForm();
            setActiveTab("list");
            fetchCantantes();
        } catch (submitError) {
            setError(submitError.message || "Error al guardar el registro");
        } finally {
            setSubmitting(false);
        }
    };

    return{
        activeTab,
        setActiveTab,
        dataCantantes,
        loading,
        submitting,
        error,
        message,
        id,
        cantante,
        setCantante,
        nacionalidad,
        setNacionalidad,
        cancion,
        setCancion,
        fetchCantantes,
        resetForm,
        openCreateForm,
        handleSubmit,
        handleEdit,
        handleDelete
    }

};

export default useCantante;