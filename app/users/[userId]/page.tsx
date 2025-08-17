interface userIdPageProps {
    params: {
        userId: string;
    };
};

const Page = ({
    params,
}: userIdPageProps) => {
               return (
                <div>User id is : {params.userId}</div>
               )
};

export default Page;