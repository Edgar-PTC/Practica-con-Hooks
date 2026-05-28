import React from "react";
import CantantesForm from "../components/CantantesForm";
import CantantesList from "../components/CantantesList";

import useCantante from "../hooks/UseCantantes";

const Cantantes = () => {
    const {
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
        openCreateForm,
        handleSubmit,
        handleEdit,
        handleDelete
    } = useCantante();

    return (
        <div className="flex h-screen items-center flex-col py-4 px-10 gap-3">
            <div className="bg-blue-500 gap-3 justify-center items-center flex flex-col w-9/10 h-40 rounded-2xl p-10">
                <h1 className="text-4xl">Modulo de cantantes</h1>
                <p className="text-center text-md">Modulo para administrar canciones y cantantes. Auth requerido</p>
                <div className="mt-2 flex flex-wrap gap-3">
                    <button
                        type="button"
                        onClick={() => setActiveTab("list")}
                        className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                        activeTab === "list"
                            ? "bg-white text-slate-900"
                            : "bg-slate-700 text-white hover:bg-slate-600"
                        }`}
                    >
                        Ver lista
                    </button>
                    <button
                        type="button"
                        onClick={openCreateForm}
                        className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                        activeTab === "form"
                            ? "bg-white text-slate-900"
                            : "bg-blue-600 text-white hover:bg-blue-500"
                        }`}
                    >
                        Nuevo registro
                    </button>
                </div>
            </div>
            
            {activeTab === "form" ? (
            <CantantesForm
                id={id}
                cantante={cantante}
                setCantante={setCantante}
                nacionalidad={nacionalidad}
                setNacionalidad={setNacionalidad}
                cancion={cancion}
                setCancion={setCancion}
                onSubmit={handleSubmit}
                onCancel={() => setActiveTab("list")}
                submitting={submitting}
                error={error}
                message={message}
            />
            ) : (
            <CantantesList
                dataCantantes={dataCantantes}
                loading={loading}
                error={error}
                onAdd={openCreateForm}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />
            )}

        </div>
    )
}

export default Cantantes;