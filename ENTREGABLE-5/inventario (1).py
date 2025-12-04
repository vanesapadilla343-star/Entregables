
# Definimos nuestro inventario usando un DICCIONARIO.
# La CLAVE es el código del producto.
# El VALOR es otro diccionario con nombre y precio.

inventario = {
    "001": {"nombre": "Manzana", "precio": 1.50},
    "002": {"nombre": "Leche", "precio": 3.20},
    "003": {"nombre": "Pan", "precio": 2.00},
    "004": {"nombre": "Huevos", "precio": 4.50},
    "005": {"nombre": "Café", "precio": 8.00}
}

def buscar_producto(codigo):
    """
    Busca un producto en el inventario por su código.
    Retorna la información del producto si existe, o None si no existe.
    """
    # .get() es mejor que usar corchetes [] porque no da error si no existe la clave
    resultado = inventario.get(codigo)
    
    return resultado