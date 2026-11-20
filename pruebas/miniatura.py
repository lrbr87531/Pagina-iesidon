from PIL import Image
import os

def crear_miniatura(ruta_imagen, ruta_miniatura, ancho_miniatura, alto_miniatura):
    """
    Crea una miniatura de una imagen.

    Args:
        ruta_imagen: La ruta de la imagen original.
        ruta_miniatura: La ruta donde se guardará la miniatura.
        ancho_miniatura: El ancho deseado para la miniatura.
        alto_miniatura: El alto deseado para la miniatura.
    """
    try:
        imagen = Image.open(ruta_imagen)
        imagen.thumbnail((ancho_miniatura, alto_miniatura))
        imagen.save(ruta_miniatura)
        print(f"Miniatura creada: {ruta_miniatura}")
    except FileNotFoundError:
        print(f"Error: No se encontró la imagen {ruta_imagen}")
    except IOError:
        print(f"Error: No se pudo abrir o guardar la imagen {ruta_imagen}")
    except Exception as e:
        print(f"Error inesperado al crear miniatura: {ruta_imagen} - {e}")

def crear_miniaturas_en_carpeta(ruta_carpeta_imagenes, ruta_carpeta_miniaturas, ancho_miniatura, alto_miniatura):
    """
    Crea miniaturas de todas las imágenes en una carpeta.

    Args:
        ruta_carpeta_imagenes: La ruta de la carpeta que contiene las imágenes originales.
        ruta_carpeta_miniaturas: La ruta de la carpeta donde se guardarán las miniaturas.
        ancho_miniatura: El ancho deseado para las miniaturas.
        alto_miniatura: El alto deseado para las miniaturas.
    """
    if not os.path.exists(ruta_carpeta_miniaturas):
        os.makedirs(ruta_carpeta_miniaturas)

    for nombre_archivo in os.listdir(ruta_carpeta_imagenes):
        if nombre_archivo.lower().endswith(('.png', '.jpg', '.jpeg')):
            ruta_imagen = os.path.join(ruta_carpeta_imagenes, nombre_archivo)
            ruta_miniatura = os.path.join(ruta_carpeta_miniaturas, nombre_archivo)
            crear_miniatura(ruta_imagen, ruta_miniatura, ancho_miniatura, alto_miniatura)
        else:
            print(f"Archivo no compatible encontrado: {nombre_archivo}")

# Configuración de rutas y tamaños (¡Modifícalas según tus necesidades!)
ruta_carpeta_imagenes = "C:\\Users\\lrbr8\\OneDrive\\Escritorio\\DOCUMENTOS PROFE LUIS 2025\\PAGINA WEB IESIDON\\imagenes\\imgcolegio" # Reemplaza con la ruta de tu carpeta de imágenes
ruta_carpeta_miniaturas = "C:\\Users\\lrbr8\\OneDrive\\Escritorio\\DOCUMENTOS PROFE LUIS 2025\\PAGINA WEB IESIDON\\imagenes\\imgcolegio\\mini" # Reemplaza con la ruta de tu carpeta de miniaturas
ancho_miniatura = 200
alto_miniatura = 200

# Ejecución del programa
crear_miniaturas_en_carpeta(ruta_carpeta_imagenes, ruta_carpeta_miniaturas, ancho_miniatura, alto_miniatura)