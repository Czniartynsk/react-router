import { useSearchParams } from "react-router"

export function Products(){
    const [searchParams] = useSearchParams()
    const category = searchParams.get("category")
    
    return (
        <div>
            <a href="/">Voltar</a>

            <h1>Produtos</h1>

            {category && (
                <span>
                    Category: <strong>{category}</strong>
                </span>
            )}

            <div className="cards">
                <a href="/products/1">Produto 1</a>
                <a href="/products/2">Produto 2</a>
                <a href="/products/3">Produto 3</a>
                <a href="/products/4">Produto 4</a>
                <a href="/products/5">Produto 5</a>
            </div>
        </div>
    )
}