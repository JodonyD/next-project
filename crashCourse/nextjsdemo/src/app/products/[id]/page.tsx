//trun react componet into an async function

export default async function Product({ params }: { params: { id: string}}) {
    //extract id by awating params
    const {id} = await params;
    return <h1>Product: {id}</h1>;
}

