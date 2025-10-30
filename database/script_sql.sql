use revisaosaep;


CREATE TABLE tbl_usuario (
    id INT AUTO_INCREMENT PRIMARY KEY,
    login VARCHAR(45) NOT NULL,
    senha VARCHAR(45) NOT NULL
);

show tables;
desc tbl_usuario;
select * from tbl_usuario;

CREATE TABLE tipo_movimentacao (
    id INT AUTO_INCREMENT PRIMARY KEY,
    tipo VARCHAR(45) NOT NULL
);

show tables;
desc tipo_movimentacao;
select * from tipo_movimentacao;

CREATE TABLE tbl_livro (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(100) NOT NULL,
    data_publicacao DATE,
    quantidade INT DEFAULT 0,
    isbn VARCHAR(45)
);

show tables;
desc tbl_livro;
select * from tbl_livro;

CREATE TABLE tbl_movimentacao (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_movimentacao INT,
    id_usuario INT,
    id_livro INT,
    quantidade INT DEFAULT 1,
    data_movimentacao DATE,
    
     FOREIGN KEY (id_movimentacao) REFERENCES tipo_movimentacao(id),
    FOREIGN KEY (id_usuario) REFERENCES tbl_usuario(id),
    FOREIGN KEY (id_livro) REFERENCES tbl_livro(id)
);

show tables;
desc tbl_movimentacao;
select * from tbl_movimentacao;